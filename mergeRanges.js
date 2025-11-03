/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges  = (ranges, threshold) => {
  // Your code here
  try {
    if(ranges.length==0)
      return [];

    ranges.sort((x,y)=> x[0] - y[0]);

    const nonOverLappingIntervals = [];
    let [start, end]= ranges[0];

    for(let i=1; i< ranges.length; i++){

      let [currStart, currEnd]= ranges[i];

      //current intervals touching or overlapping with previous one 
      if(currStart<=end){
        end= Math.max(end, currEnd)
      }
      //difference between current and previous intervals in equal or less than threshold
      else if(currStart - end <= threshold){
        end= currEnd;
      }
      //non overlapping interval
      else{
        nonOverLappingIntervals.push([start, end]);
        start = currStart;
        end = currEnd;
      }

    }
    nonOverLappingIntervals.push([start, end]);
    return nonOverLappingIntervals;
  } 
  catch (error) {
    console.log(`Error occurred in mergeRanges.js: ${error.message}`);
  }
  
}

export default mergeTimeRanges ;
