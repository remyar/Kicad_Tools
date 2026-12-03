export default async (components, librarieName) => {
    try {
        let definition = "(kicad_symbol_lib (version 20211014) (generator kicad_symbol_editor)\r\n";

        for (let component of components) {
            if (component?.isAlreadyLibraire && (component?.isAlreadyLibraire == true)) {
            } else {
                let result = await window.electron.ipcRenderer.invoke("api.kicad6.GetSymbol", { component: component, librarieName: librarieName });

                definition += result;
            }

            definition += "\r\n";
        }

        definition += ")";

        return {
            librarieContent: definition
        };
    } catch (err) {
        throw err;
    }
}
