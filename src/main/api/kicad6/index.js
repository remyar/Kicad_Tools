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
    },
    GetFootprint: async (_component, mainWindow, middleware) => {
        return new Promise(async (resolve, reject) => {
            let component = _component.component;
            let librarieName = _component.librarieName;
            try {

                const cadUrl = `https://easyeda.com/api/products/${component.lcscPartNumber}/components?version=6.5.44`;
                let res = await middleware.fetch.Get(cadUrl);
                let js = JSON.parse(res);
                if (js.success == true) {
                    let _res = await middleware.easyeda.GetFootprint(js.result);
                    footprint = _res;
                }

                let exporter = new middleware.kicad6.ExporterFootprintKicad(footprint);
                let kicad_footprint_lib = exporter.export(false, librarieName);
                resolve(
                    kicad_footprint_lib
                );
            } catch (err) {
                reject(err);
            }
        });
    },
    Get3DModel: async (_component, mainWindow, middleware) => {
        return new Promise(async (resolve, reject) => {
            let component = _component.component;
            let librarieName = _component.librarieName;
            try {
                let exporter = new middleware.kicad6.Exporter3dModelKicad(_.cloneDeep(component.model3d));
                let kicad_3d_model = exporter.export();
                resolve(
                    kicad_3d_model
                );
            } catch (err) {
                reject(err);
            }
        });
    }
}