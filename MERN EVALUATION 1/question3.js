function once(fn) {
    let call = false;
    return function () {
        if (!call) {
            call = true;
            fn();
        }
    };
}

function greet() {
    console.log("Hello");
}

const greetOnce = once(greet);
greetOnce(); 
greetOnce(); 
greetOnce(); 
