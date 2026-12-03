import _ from "lodash";

export default {
    GetSymbol: async (_component, mainWindow, middleware) => {
        let component = _component.component;
        let librarieName = _component.librarieName;
        return new Promise(async (resolve, reject) => {
            try {
                if (component.description) {
                    component.symbol.info.description = component.description;
                }

                let exporter = new middleware.kicad6.ExporterSymbolKicad(_.cloneDeep(component.symbol));
                let kicad_symbol_lib = exporter.export(false, librarieName);

                resolve(
                    kicad_symbol_lib
                );

            } catch (err) {
                reject(err);
            }
        });
    }
}