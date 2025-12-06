import { transformValue } from "../switchconvert/converters/shiiresakiMaster";
import { writeLog } from "../utils/logger";

export const mapping = {

    mergeData: async function(input: string[][], format: Record<string, string>): Promise<Record<string, string>[]>{
        try{

            // 3-1.インプットデータ加工準備
            const Oldheader = input[0]; //CSVファイルのヘッダー
            const OlddataRows = input.slice(1); //CSVファイルのデータ本体を1レコードずつ取り出す

            // アウトプットのヘッダー取得
            const outputHeader = Object.keys(format);

            const result: Record<string, string>[] = [];

            // インプットデータの列数だけ処理を繰り返す
            for (const row of OlddataRows){

                const record: Record<string, string> = {};

                // 3-2.必要情報を取り出す
                outputHeader.forEach(newData => {
                    const OldRecord = format[newData];

                    const index = Oldheader.indexOf(OldRecord);

                    // 3-3. 変換が必要なデータは変換
                    record[newData] = transformValue(newData, row[index]);

                });

                result.push(record);
            }

        return result;

        }catch(err: any){
            writeLog(`データマージエラー: ${err.message}`);
            return [];
        }
    },
};