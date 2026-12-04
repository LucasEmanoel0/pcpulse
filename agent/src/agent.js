import si from 'systeminformation';

const cpu = await si.cpu();
const mem = await si.memLayout();
const meminfo = await si.mem();
const mainboard = await si.system();
const graph = await si.graphics();
const disk = await si.diskLayout();
const board = await si.baseboard();

function getGpuData(controllers) {
        const listvram = controllers.map((controller) => (controller.vram));
        const maiorvram = Math.max(...listvram);

        const boardvram = controllers.find((controller) => parseInt(controller.vram) === maiorvram);
        return { vram: maiorvram, model: boardvram.model };
    }

const cpudata = {
    manufacturer: cpu.manufacturer,
    brand: cpu.brand,
    speed: cpu.speed,
    cores: cpu.cores ,
    physicalCores: cpu.physicalCores,

}

const mainboarddata = {
    manufacturer: mainboard.manufacturer,
    model: mainboard.model,
    version: mainboard.version
}
const baseboarddata = {
    manufacturer: board.manufacturer,
    model: board.model,
    version: board.version
}

const memdata = {
    total: meminfo.total,
    free: meminfo.free,
    used: meminfo.used,
    type: mem[0].type,
}
const gpudata = getGpuData(graph.controllers);

const diskdata = {
    model: disk[0].model,
    size: disk[0].size,
    type: disk[0].type,
}


console.log(cpudata)
console.log(mainboarddata)
console.log(memdata)
console.log(gpudata)
console.log(diskdata)
console.log(baseboarddata)


