function greetUser(name: string, title: string = "Mr./Ms."): string {
     let text: string;
    if (title !== "") {
        text = "Hello, " + title + " " + name + "!";
     } else {
         text = "Hello, " + name + "!";
     }
     return text;
 }
console.log(greetUser("Lasya"));
console.log(greetUser("Lasya", "Dr."));