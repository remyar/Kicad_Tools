import HTMLParser from 'node-html-parser';

export default {
    getComponent: async (url, mainWindow, middleware) => {
        try {
            let component = {};
            let response = await middleware.fetch.Get(url.url);
            let html = HTMLParser.parse(response);

            const nextData = html.querySelector("#__NEXT_DATA__");

            if (nextData) {
                const data = JSON.parse(nextData.textContent);
                component.manufacturer = data.props?.pageProps?.webData?.brandNameEn ?? null;
                component.lcscPartNumber = data.props?.pageProps?.webData.productCode ?? null;
                component.manufacturerPartNumber = data.props?.pageProps?.webData.productModel ?? null;
                component.datasheet = data.props?.pageProps?.webData.pdfUrl ?? null;
                component.description = data.props?.pageProps?.webData.productDescEn ?? null;
                component.package = data.props?.pageProps?.webData.encapStandard ?? null;
            }

            component.has3dModel = false;
            component.hasSymbol = false;
            component.hasFootprint = false;

            return component;
        } catch (err) {
            throw err;
        }
    },
    getSymbol: async (component, mainWindow, middleware) => {
        try {
            let symbol = undefined;
            const cadUrl = `https://easyeda.com/api/products/${component.component.lcscPartNumber}/components?version=6.5.44`;
            let res = await middleware.fetch.Get(cadUrl);
            let js = JSON.parse(res);
            if (js.success == true) {
                let _res = await middleware.easyeda.GetSymbol(js.result);
                symbol = _res;
            }
            return symbol;
        } catch (err) {
            throw err;
        }
    },
    getFootprint: async (component, mainWindow, middleware) => {
        try {
            let footprint = undefined;
            const cadUrl = `https://easyeda.com/api/products/${component.component.lcscPartNumber}/components?version=6.5.44`;
            let res = await middleware.fetch.Get(cadUrl);
            let js = JSON.parse(res);
            if (js.success == true) {
                let _res = await middleware.easyeda.GetFootprint(js.result);
                footprint = _res;
            }
            return footprint;
        } catch (err) {
            throw err;
        }
    },
    get3DModelWRML: async (component, mainWindow, middleware) => {
        try {
            const cadUrl = "https://easyeda.com/analyzer/api/3dmodel/" + component.component.footprint.model_3d.uuid;
            let res = await middleware.fetch.Get(cadUrl);

            component.component.footprint.model_3d.raw_obj = res;
            let _res = undefined;
            if (res != undefined) {
                _res = await middleware.easyeda.Get3DModel(component.component.footprint.model_3d.raw_obj);
            }
            return _res;
        } catch (err) {
            throw err;
        }
    },
    get3DModelSTEP: async (component, mainWindow, middleware) => {
        try {
            const cadUrl = "https://modules.easyeda.com/qAxj6KHrDKw4blvCG8QJPs7Y/" + component.component.footprint.model_3d.uuid;
            let res = await middleware.fetch.Get(cadUrl);

            component.component.footprint.model_3d.step = res;
           
            return res;
        } catch (err) {
            throw err;
        }
    }


}