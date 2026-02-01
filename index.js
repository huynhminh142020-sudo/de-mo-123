let email = "Huynhminh@gmai.com";
let ngayTao = "10/10/2022";
let ngayXoa = "11/11/2023";
let ngayCapNhat = "12/12/2025";
let ten = "Minh";
let ho = "Huỳnh";
console.log(email,ngayTao,ngayXoa,ngayCapNhat,ten,ho);


let str1 = "hello";
let str2 = "mindx";
let result = str1 + str2;
console.log(result,); 


let str = "helllllo mindx";
console.log("Số lượng ký tự trong chuỗi", str.length); 

let data = "banana apple mango grapes orange";
let fruit = data.split(",");
console.log(fruit);

let text = "    heeloo mindx   ";
let trimedText = text.trim();
console.log(trimedText);

let temperature = 40;

if (temperature > 30) {
    console.log("nóng quá")
}
else{
    console.log("mát quá")
}


for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}