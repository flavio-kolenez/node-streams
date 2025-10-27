import fs from "fs";
import path from "path";

export const ensureDirectoryExists = (dirPath: string) => {
    if(!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    };
};

export const fileExists = async (filePath: string) => {
    try {
        await fs.promises.access(filePath, fs.constants.F_OK);
        return true;
    } catch (error) {
        return false;
    };
};

export const uploadDirectory = path.resolve(process.cwd(), "uploads");

ensureDirectoryExists(uploadDirectory);