import electron from 'electron';
import fs from 'fs';
import path from 'path';

export default {
    getFilenameForOpen: async (value, _mainWindow) => {
        try {
            let path = await electron.dialog.showOpenDialog(_mainWindow, {
                properties: ['openFile'], filters: value,
            })
            return path;
        } catch (err) {
            throw err;
        }
    },
    getFilenameForSave: async (value, _mainWindow) => {
        try {
            let _path = await electron.dialog.showSaveDialog(_mainWindow, {
                filters: value,
            })
            return _path;
        } catch (err) {
            throw err;
        }
    },
    readFile: async (filepath) => {
        try {
            let fileContent = fs.readFileSync(filepath);
            return fileContent;
        } catch (err) {
            throw err;
        }
    },
    writeFile: async (value, _mainWindow) => {
        async function _saveFile(p, filename, data) {
            if (fs.existsSync(p) == false) {
                fs.mkdirSync(p, { recursive: true });
            }

            if (fs.existsSync(p) == true) {
                fs.writeFileSync(path.resolve(p, filename.replace('\\', '_').replace('/', '_')), data);
            }
        }

        try {
            let filename = value?.filepath?.replace(/^.*[\\\/]/, '') || "";
            let filepath = value?.filepath?.replace(filename, '') || "";

            await _saveFile(filepath, filename, value.data || "");

            return true;
        } catch (err) {
            throw err;
        }
    }
}