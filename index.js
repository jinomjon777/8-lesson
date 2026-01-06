// amaliyot
// 2-masala
// function findTwoLargesNumbers(arr){
//     let result=[]
// for (let i = 0; i < arr.length; i++) {
//     let Arr=arr.sort((a,b)=> a-b)
//     result.push(Arr[Arr.length-1],Arr[Arr.length-2])
//     break
// }
// return result
// }
// console.log(findTwoLargesNumbers([10,5,20,8]));

// 3-masala
// function maxProduct(arr){
// let result=0
// let Arr=arr.sort((a,b)=>a-b)
// for (let i = 0; i < Arr.length; i++) {
//     result=Arr[Arr.length-2]*Arr[Arr.length-1]
// }
// return result
// }
// console.log(maxProduct([1,10,2,6,5]));

//////////////////////homework///////////////////////

// 1-masala
// function polindrom(str){
// let Str=str.split("").reverse().join("")
// if(str===Str){
// return true
// }else{
// return false
// }
// }
// console.log(polindrom("aba"));

// 2-masala
// function decimalToBinary(n) {
//     let result = ""
//     for (; n > 0; n = Math.floor(n / 2)) {
//         result = (n % 2) + result
//     }
//     return result 
// }
// console.log(decimalToBinary(2));

// 3-masala
// function swapElements(arr,i,j){
// [arr[i],arr[j]]=[arr[j],arr[i]]
// return arr
// }
// console.log(swapElements([1,2,3,4],1,2));


// 4-masala
// function letterFrenquest(str){
// let obj={}
// let result=""
// for (let i = 0; i < str.length; i++) {
//      if(obj[str[i]]){
//         obj[str[i]]++
//      }else{
//         obj[str[i]]=1
//      }
// }
// return obj
// }
// console.log(letterFrenquest("javascript"));

// 5-masala
// function isAnagram(str1, str2) {
//     if (str1.length !== str2.length) {
//         return false
//     }
//     let obj = {}
//     for (let i = 0; i < str1.length; i++) {
//         obj[str1[i]] = (obj[str1[i]] || 0) + 1
//     }
//     for (let i = 0; i < str2.length; i++) {
//         if (!obj[str2[i]]) {
//             return false
//         }
//         obj[str2[i]]--
//     }
//     return true
// }
// console.log(isAnagram("listen", "silten"));

// 6-masala
// function longestUniqueSubstring(str) {
//     let max = 0
//     for (let i = 0; i < str.length; i++) {
//         let Str = ""
//         for (let j = i; j < str.length; j++) {
//             if (Str.includes(str[j])) {
//                 break
//             }
//             Str += str[j]
//         }
//         if (Str.length > max) {
//             max = Str.length
//         }
//     }
//     return max
// }
// console.log(longestUniqueSubstring("abcabcbb")) 
// console.log(longestUniqueSubstring("bbbbb")) 

// 7-masala
// function maxSubArraySum(arr) {
//     let currentSum = arr[0]
//     let maxSum = arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         currentSum = Math.max(arr[i], currentSum + arr[i])
//         maxSum = Math.max(maxSum, currentSum)
//     }
//     return maxSum
// }
// console.log(maxSubArraySum([-2,1,-3,-4,1,2,1,-5,4]))


// 8-masala
// function findTwoSum(arr,num){
// let result=[]
// for (let i = 0; i < arr.length; i++) {
//     for (let j = i; j < arr.length; j++) {
//         if(arr[i]+arr[j]===num){
//             result.push(arr[i],arr[j])
//         }
//     }
//     }  
//     return result
// }
// console.log(findTwoSum([2,7,11,15],18));

// 9-masala
// function longestConsecutive(arr){
// let result=[]
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]<arr[i+1]){
//         result.push(arr[i])
//     }else{
//         result.push(arr[i])
//         break
//     }
// }
// return result
// }
// console.log(longestConsecutive([1,4,200,2,3]));

// 10-masala
// function sunPositivAndNegativ(arr){
// let obj={ positiv: 0, negativ: 0}
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]>0){
//         obj.positiv+=arr[i]
//     }else if(arr[i]<0){
//         obj.negativ+=arr[i]
//     }
// }
// return obj
// }
// console.log(sunPositivAndNegativ([1,-2,3,-4,5]));





