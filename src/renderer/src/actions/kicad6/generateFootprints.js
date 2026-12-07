export default async (components, librarieName) => {
    try {
        let footprints = [];

        for (let component of components) {

            if (component?.isAlreadyLibraire && (component?.isAlreadyLibraire == true)) {

            } else {
                let result = await window.electron.ipcRenderer.invoke("api.kicad6.GetFootprint", { component: component, librarieName: librarieName });

              //  let footprint = await utils.kicad6.getFootprint(component, librarieName);
                footprints.push({ name: component.footprint.info.name, footprint: result });
            }
        }

        return {
            footprints: footprints
        };

    } catch (err) {
        throw err;
    }
}