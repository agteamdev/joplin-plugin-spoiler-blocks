import joplin from 'api';
import { ContentScriptType, ToolbarButtonLocation } from 'api/types';

// Escape text so it can be safely placed inside HTML attributes / textarea
const escapeHtml = (text: string): string =>
	text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');

// Dialog texts. The language comes from Joplin's own `locale` setting.
// English is the fallback; add a language by adding an entry here.
const dialogStrings = {
	en: { title: 'Title', color: 'Color', content: 'Content', defaultTitle: 'Spoiler', defaultBody: 'Content' },
	ru: { title: 'Заголовок', color: 'Цвет', content: 'Содержимое', defaultTitle: 'Спойлер', defaultBody: 'Содержимое' },
};

// Bootstrap-style colors. `value` goes after ":[" in the markup; the first entry
// is the default look and adds nothing. `rgb` is only used for the swatches.
const spoilerColors = [
	{ value: '', name: 'secondary', rgb: '128, 128, 128' },
	{ value: 'primary', name: 'primary', rgb: '13, 110, 253' },
	{ value: 'success', name: 'success', rgb: '25, 135, 84' },
	{ value: 'danger', name: 'danger', rgb: '220, 53, 69' },
	{ value: 'warning', name: 'warning', rgb: '255, 193, 7' },
	{ value: 'info', name: 'info', rgb: '13, 202, 240' },
	{ value: 'light', name: 'light', rgb: '248, 249, 250' },
	{ value: 'dark', name: 'dark', rgb: '33, 37, 41' },
];

const getDialogStrings = async () => {
	try {
		const locale = String((await joplin.settings.globalValue('locale')) || 'en').toLowerCase();
		return locale.startsWith('ru') ? dialogStrings.ru : dialogStrings.en;
	} catch (error) {
		return dialogStrings.en;
	}
};

joplin.plugins.register({
	onStart: async function() {

		// Dialog for entering title and body of a new spoiler block.
		// Mobile Joplin has no dialog API (only showMessageBox), so this may be null there.
		let dialogHandle: any = null;
		try {
			dialogHandle = await joplin.views.dialogs.create('spoiler_block_dialog');
		} catch (error) {
			dialogHandle = null;
		}

		// Spoiler block command
		await joplin.commands.register({
			name: 'insert_spoiler_block',
			label: 'Spoiler block',
			iconName: 'fas fa-eye-slash',
			execute: async () => {

				// If the user selected text, prefill the body with it
				const selectedText = (await joplin.commands.execute('selectedText') as string) || '';

				const t = await getDialogStrings();

				// No dialog (mobile): insert a block from the selection or the default texts
				if (!dialogHandle) {
					const plainTitle = t.defaultTitle;
					const plainBody = selectedText.trim() || t.defaultBody;
					if (selectedText) {
						await joplin.commands.execute('replaceSelection', '');
					}
					await joplin.commands.execute('insertText', `:[\n${plainTitle}\n\n${plainBody}\n\n]:`);
					return;
				}

				const swatchesHtml = spoilerColors.map((c, i) =>
					`<label class="swatch" title="${c.name}"><input type="radio" name="color" value="${c.value}"${i === 0 ? ' checked' : ''} /><span style="background: rgb(${c.rgb})"></span></label>`
				).join('');

				await joplin.views.dialogs.setHtml(dialogHandle, `
					<div class="wrap">
						<form name="spoiler">
							<label class="field-label" for="title">${t.title}</label>
							<input type="text" id="title" name="title" value="${escapeHtml(t.defaultTitle)}" autofocus />
							<span class="field-label">${t.color}</span>
							<div class="swatches">${swatchesHtml}</div>
							<label class="field-label" for="body">${t.content}</label>
							<textarea id="body" name="body">${escapeHtml(selectedText)}</textarea>
						</form>
					</div>
					<style>
						/* Joplin sizes the dialog by #joplin-plugin-content, so the width
						   is set on it and the padding lives INSIDE it (padding on body
						   is not measured, which is what clipped the fields before). */
						#joplin-plugin-content { min-width: 520px; }
						.wrap { padding: 16px; box-sizing: border-box; }
						form { display: flex; flex-direction: column; gap: 6px; }
						.field-label { font-size: 12px; opacity: 0.65; margin-top: 6px; }
						input, textarea {
							width: 100%;
							box-sizing: border-box;
							margin: 0;
							font: inherit;
							padding: 7px 9px;
							color: inherit;
							background: transparent;
							border: 1px solid rgba(128, 128, 128, 0.45);
							border-radius: 5px;
							outline: none;
						}
						input:focus, textarea:focus { border-color: rgba(128, 128, 128, 0.95); }
						textarea { height: 170px; resize: none; display: block; }
						.swatches { display: flex; gap: 10px; padding: 2px 0 4px; }
						.swatch { position: relative; cursor: pointer; }
						.swatch input { position: absolute; opacity: 0; width: 0; height: 0; padding: 0; border: 0; }
						.swatch span {
							display: block;
							width: 24px;
							height: 24px;
							border-radius: 50%;
							box-sizing: border-box;
							box-shadow: inset 0 0 0 1px rgba(128, 128, 128, 0.5);
						}
						.swatch input:checked + span { outline: 2px solid currentColor; outline-offset: 2px; }
						.swatch input:focus-visible + span { outline: 2px dashed currentColor; outline-offset: 2px; }
					</style>
				`);

				await joplin.views.dialogs.setButtons(dialogHandle, [
					{ id: 'ok' },
					{ id: 'cancel' },
				]);

				const result = await joplin.views.dialogs.open(dialogHandle);
				if (result.id !== 'ok') return;

				const form = result.formData?.spoiler || {};

				// Title must be one line, body must not be empty (the parser needs it)
				const title = (form.title || t.defaultTitle).replace(/\s*\n\s*/g, ' ').trim() || t.defaultTitle;
				const body = (form.body || '').trim() || t.defaultBody;

				// Only known color names are accepted; anything else means the default look
				const chosen = String(form.color || '');
				const color = spoilerColors.some(c => c.value !== '' && c.value === chosen) ? chosen : '';

				const spoilerText = `:[${color ? ' ' + color : ''}\n${title}\n\n${body}\n\n]:`;
				if (selectedText) {
					// Remove the selected text first; its content is already in the dialog
					await joplin.commands.execute('replaceSelection', '');
				}
				await joplin.commands.execute('insertText', spoilerText);
			}
		});


		// Toolbar button and keyboard shortcut for the spoiler block
		try {
			await joplin.views.toolbarButtons.create('insert_spoiler_block', 'insert_spoiler_block', ToolbarButtonLocation.EditorToolbar);
		} catch (error) {
			// Not available on this platform
		}

		try {
		await joplin.views.menus.create('spoiler_block', 'Insert spoiler block', [
			{
				commandName: 'insert_spoiler_block',
				accelerator: 'Ctrl+Alt+P'
			}
		]);
		} catch (error) {
			// Menus are not available on this platform
		}

		// Register the Markdown-it plugin (renders the spoiler blocks)
		await joplin.contentScripts.register(
			ContentScriptType.MarkdownItPlugin,
			'Spoilers',
			'./spoilers.js'
		);
	},
});
