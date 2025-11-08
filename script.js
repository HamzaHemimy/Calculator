function getNums() {
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('res').innerText = " Please enter two valid numbers!";
        return null;
    }
    return { num1, num2 };
}

function Numberadd() {
    const nums = getNums();
    if (!nums) return;
    document.getElementById('res').innerText = "Result: " + (nums.num1 + nums.num2);
}
function Numbermin() {
    const nums = getNums();
    if (!nums) return;
     document.getElementById('res').innerText = "Result: " + (nums.num1 - nums.num2);
    
}
function Numberby() {
    const nums = getNums();
    if(!nums) return;
     document.getElementById('res').innerText = "Result: " + (nums.num1 * nums.num2);
}
function Numberover() {
    const nums = getNums();
    if (!nums)return;
    if (nums.num2 === 0){
        document.getElementById("res").innerText = "Division by zero is not allowed!";
        return null;
    }
    document.getElementById("res").innerText = "Result:" + (nums.num1/nums.num2);
    
}
function clearAll() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('res').innerText = "";
}