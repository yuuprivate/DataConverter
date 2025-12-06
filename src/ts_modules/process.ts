import { writeLog } from "./utils/logger";
import { readCsv } from "./io/csvReader";
import { switchTable } from "./switchconvert/tableSwitch";
import { mapping } from "./merge/csvMerger";
import { writeCsv } from "./io/csvWriter";
import path from "path";

export async function transportData(file: string){
    try{
        // 1.インプットデータ取込(OBiC7データ)
        const [input, inputErr] = await handleError(readCsv.readCsvContents(file));
        if(inputErr) return; 

        // 2.テーブル名でアウトプットの(SMILE V)フォーマットデータ読込
        const [mappingRule, mappingRuleErr] = await handleError(switchTable.tableSwitcher(file));
        if(mappingRuleErr) return;

        // 3.アウトプットデータ作成(配列にため込んで最後に一括書きこみする)
        const [output, outputErr] = await handleError(mapping.mergeData(input, mappingRule));
        if(outputErr) return;

        // 4.アウトプットデータ吐出し
        await writeCsv.writeCsvContents(output, path.resolve(__dirname,`../../outputs/${file}output.csv`));

    }catch(err: any){
        writeLog(`エラー : ${err.message}`);
    }
}

const handleError = (promise: Promise<any>) => {
    return promise
        .then(data => ([data, undefined]))
        .catch(error => Promise.resolve([undefined, error]));
}