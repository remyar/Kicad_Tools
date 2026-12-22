export default async (components, librarieName) => {
    try {
        let models3d = [];

        for (let component of components) {

            if (component?.isAlreadyLibraire && (component?.isAlreadyLibraire == true)) {

            } else {
                //let result = await window.electron.ipcRenderer.invoke("api.kicad6.Get3DModel", { component: component, librarieName: librarieName });
                models3d.push({ name: component.footprint.model_3d.name, model3d: component.model3d });
            }
        }

        return {
            models3d: models3d
        };

    } catch (err) {
        throw err;
    }
}