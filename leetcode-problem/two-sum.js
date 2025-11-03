const twoSum = (nums, target) => {
    let dmap = new Map()

    for( let i = 0 ; i < nums.length ; i++ ){
        const diff = target - nums[i]
        if(dmap.has(diff)){
            return [dmap.get(diff), i]
        }
        dmap.set(nums[i], i)
    }
    return null ; 
};

console.log(twoSum([2,7,11,15], 9));