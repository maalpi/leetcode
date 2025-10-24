function twoSum(nums: number[], target: number): number[] {
    const result: number[] = [];

    for(let i =0; i<nums.length; i++){
        for(let j = i+1; j<nums.length; j++){
            if(nums[i] + nums[j] === target){
                result.push(i,j);
            }
        }
    }

    return result;
};

console.log(twoSum([2,7,11,15], 9));


// Uso uma matriz para realizar o calculo de todos os numeros e verificar se a soma de dois deles é igual ao target.
// O(n^2)