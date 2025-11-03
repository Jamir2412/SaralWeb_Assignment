import fs from "fs";
import mergeTimeRanges from "./mergeRanges.js";

try {
    // Read input JSON file
    const data = JSON.parse(fs.readFileSync("./input.json"));
    const { ranges, threshold } = data;

    // calling function to merge over-lapping intervals
    const nonOverLappingIntervals = mergeTimeRanges(ranges, threshold);

    //console logging the non-overlapping, sorted intervals
    console.log(JSON.stringify(nonOverLappingIntervals, null, 0));
} 
catch (error) {
    console.log(`Error occurred in index.js: ${error.message}`);
}
