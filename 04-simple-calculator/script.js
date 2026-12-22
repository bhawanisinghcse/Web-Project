const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultSpan = document.getElementById("result");

function getNumbers() {
  if (num1Input.value === "" || num2Input.value === "") {
    resultSpan.textContent = "Please enter both numbers";
    return null;
  }
  return [Number(num1Input.value), Number(num2Input.value)];
}

document.getElementById("addBtn").addEventListener("click", function () {
  const nums = getNumbers();
  if (nums) resultSpan.textContent = nums[0] + nums[1];
});

document.getElementById("subBtn").addEventListener("click", function () {
  const nums = getNumbers();
  if (nums) resultSpan.textContent = nums[0] - nums[1];
});

document.getElementById("mulBtn").addEventListener("click", function () {
  const nums = getNumbers();
  if (nums) resultSpan.textContent = nums[0] * nums[1];
});

document.getElementById("divBtn").addEventListener("click", function () {
  const nums = getNumbers();
  if (!nums) return;
  if (nums[1] === 0) {
    resultSpan.textContent = "Cannot divide by zero";
    return;
  }
  resultSpan.textContent = nums[0] / nums[1];
});
