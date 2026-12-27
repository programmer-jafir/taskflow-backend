// const cook = (food: string, done: (meal: string) => void) => {
//     setTimeout(() => {
//         done(`Meal is ready: ${food}`);

//     }, 1000);
// }

// cook("rice", (rice) => {
//     console.log(rice);
//     cook("beans", (beans) => {
//         console.log(beans);
//         cook("chicken", (chicken) => {
//             console.log(chicken);
//         });
//     });
// });


const cookAsync = (food: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (food === "") {
                reject("Food cannot be empty");
            } else {
                resolve(`Meal is ready: ${food}`);
            }
        }, 1000);
    });
}

cookAsync("rice")
    .then((rice) => {
        console.log(rice);
        return cookAsync("beans");
    })
    .then((chicken) => {
        console.log(chicken);
    })
    .catch((error) => {
        console.error(error);
    });