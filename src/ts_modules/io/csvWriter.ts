import path from "path";
import { writeLog } from "../utils/logger";
import fs from "fs";

/**
 *@param data Record<string, string>{} mergeDataの結果
 *@param outputPath 出力先CSVファイルパス 
 */

 export const writeCsv = {
    writeCsvContents: async function(data: Record<string, string>[], outputPath: string): Promise<void>{
        try{
            if(data.length === 0){
                writeLog("CSV書込エラー: 出力データが空です");
                return;
            }

            // CSV形式で出力
            const header = Object.keys(data[0]);
            const lines = [header.join(",")];

            data.forEach((record) => {
                const row = header.map((col) =>{
                    // 値にカンマやダブルクォートが入る場合はエスケープ
                    const val = record[col] ?? "";
                    if(val.includes(",") || val.includes('"') || val.includes("\n")){
                        return `"${val.replace(/"/g, '""')}"`;
                    }
                    return val;
                });
                lines.push(row.join(","));
            });
            
            // ディレクトリが無ければ作成
            const dir = path.dirname(outputPath);
            if(!fs.existsSync(dir)){
                fs.mkdirSync(dir, { recursive: true});
            }

            //ファイルに書き込み
            fs.writeFileSync(outputPath, lines.join("\n"), { encoding: "utf-8"});
            writeLog(`CSV出力完了: ${outputPath}`);

        }catch(err: any){
            writeLog(`CSV出力エラー: ${err.message}`);
        }
    }
 }