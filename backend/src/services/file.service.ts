import { createReadStream, createWriteStream } from "fs";
import { readFile } from "fs/promises";
import { createInterface } from "readline";
import { Transform } from "stream";
import { pipeline } from "stream/promises";

const fileName = "largeFile.csv";

async function brokenApp() {
    await readFile(fileName, "utf8");
};

function readLargeFile() {
    const readStream = createReadStream(fileName, { encoding: "utf-8" });
    
    // Chunk é cada pedacinho da leitura do arquivo
    // É o tal do buffer
    readStream.on("data", (chunk) => {
        console.log(chunk);
    });
};

function transformCSVLine(line: string) {
    const parts = line.split(",");

    if (parts.length === 3) {
        parts[0] = parts[0].trim().toUpperCase();
        const alterationDate = new Date().toISOString();

        return [...parts, alterationDate].join(",") + "\n";
    };   

    return line + "\n";
};

async function processCSVFile(inputFilePath: string, outputFilePath: string) {
    try {
        const readStream = createReadStream(inputFilePath, { encoding: "utf8" });
        const writeStream = createWriteStream(outputFilePath, { encoding: "utf8" });
        const lineReader = createInterface({
            input: readStream
        });

        const transformStream = new Transform({
            objectMode: true,
            transform(chunk: string, encoding, callback){
                callback(null, transformCSVLine(chunk));
                console.log(chunk);
            }
        })

        pipeline(lineReader, transformStream, writeStream);

    } catch (error) {   
        console.log("Erro ao processar o CSV: \n\n", error)
    }
};

async function processCsvFile(inputFilePath: string, outputFilePath: string) {
  try {
    const readStream = createReadStream(inputFilePath, { encoding: "utf8" });
    const writeStream = createWriteStream(outputFilePath, { encoding: "utf8" });
    const lineReader = createInterface({
      input: readStream,
    });

    const transformStream = new Transform({
      objectMode: true,
      transform(chunk: string, encoding, callback) {
        callback(null, transformCsvLine(chunk));
        //console.log(transformCsvLine(chunk));
      },
    });

    pipeline(lineReader, transformStream, writeStream);
  } catch (error) {
    console.error("Erro ao processar o CSV", error);
  }
}


// brokenApp();
// readLargeFile();
processCsvFile(fileName, "output.csv");