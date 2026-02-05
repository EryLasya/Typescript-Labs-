type Value=string|number;

function formatValue(value: Value) {
    if (typeof value==="string") {
        console.log(value.toUpperCase());
    } else {
        console.log(Math.round(value));
    }
}

formatValue("hello lasya");
formatValue(56.57);
