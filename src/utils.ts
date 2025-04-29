import * as fs from 'fs';

export function random(min: number, max: number, fn: (x: number) => void): number {
    const r = Math.floor(Math.random() * (max - min + 1)) + min;
    for (let i = 0; i < r; i++) {
        fn(r + i);
    }
    return r;
}

export async function writeResource(config: any, resource: any) {
    console.log('Writing resource', resource.resourceType);
    const streams = config.streams || {};
    if (!fs.existsSync('result')) {
        fs.mkdirSync('result', { recursive: true });
    }
    let stream = streams[resource.resourceType] 
    if (!stream) {
      stream = fs.createWriteStream('result/' + resource.resourceType + '.ndjson');
      streams[resource.resourceType] = stream;
    }
    return stream.write(JSON.stringify(resource) + '\n');
}

export async function closeStreams(config: any) {
    const streams: Record<string, fs.WriteStream> = config.streams || {};
    const closePromises = Object.entries(streams).map(([key, stream]) => {
        console.log('Closing stream for ' + key);
        stream.end();
        return new Promise<void>((resolve, reject) => {   
            stream.on('finish', () => {
                console.log('Stream for ' + key + ' closed');
                resolve();
            });
            stream.on('error', (err) => {
                console.error('Stream for ' + key + ' error', err);
                reject(err);
            });
        });
    });
    
    await Promise.all(closePromises);
    console.log('Streams closed');
}

export function generate(config: any, generate: (config: any, id: number) => any) {
    for (let i = 1; i <= config.total; i++) {
        generate(config, i);
    }
    closeStreams(config);
}