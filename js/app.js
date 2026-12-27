const cl = console.log;

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    });
}

function FetchProductID() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let ProdID = crypto.randomUUID();
                resolve(ProdID);
            } else {
                let err = "Error while fetching Product ID";
                reject(err);
            }
        }, 1000);
    })
}

function FetchProductbyID(ProdID) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let ProdObj = {
                    name: "Samsung",
                    price: "55000",
                    id: ProdID
                }
                resolve(ProdObj);
            } else {
                let err = "Error While fetching Product";
                reject(err);
            }
        }, 900);
    })
}

function FetchProductReview(obj) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let reviews = ["Very Good Product", "Durable"];
                let NewObj = {
                    ...obj,
                    review: reviews
                }
                resolve(NewObj);
            } else {
                let err = "Unable to fetch Product Reviews";
                reject(err);
            }
        }, 800);
    })
}

function templating(obj) {
    cl("UI Done");
}

async function Oninit() {
    try {
        let res1 = await FetchProductID();
        cl(res1);
        let res2 = await FetchProductbyID(res1);
        cl(res2);
        let res3 = await FetchProductReview(res2);
        cl(res3);
        templating();
    } catch (err) {
        snackbar(err, "error");
    }
}

Oninit();