import fs from "fs";
import path from "path";
import { writeLog } from "../utils/logger";

export const switchTable = {
        
    tableSwitcher :async function(file: string):Promise<Record<string, string>>{

        // ファイルに拡張子を付与
        file = `${file}.ts`;
    
        // 絶対ファイルパス
        const filePath = path.resolve(__dirname, "./mappings", file);

        try{

            if(!fs.existsSync(filePath)){
                writeLog(`マッピングファイルが見つかりません :${filePath}`);
                return {};
            }

            // 動的にinport
            const module = await import(filePath);
            const mapping = module.default ?? module;

            writeLog(`取得マッピングファイル :${filePath}`);

            return mapping as Record<string,string> ?? {};

        } catch (err: any) {
            console.error(`テーブル切替エラー: ${err.message}`);
            return {};
        }
    }
}