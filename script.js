function getActiveUsers(users){
    return users.filter(a => a.isActive)
}
var getUserNames = list => list.map(entry => entry.name)
function findUserByID(users, id){
    for(i = 0; i < users.length; i++){
        if (users[i].id == id){
            return users[i]
        }
    }
    return null
}
function getUserStatistics(users){
    amnt = users.length
    activeamnt = getActiveUsers(users).length
    inactiveamnt = amnt-activeamnt
    return {total: amnt, active: activeamnt, inactive: inactiveamnt}
}
function getAverageAge(users){
    total = 0
    users.forEach(element =>{
        total += element.age
    })
    return total / users.length
}
function groupUsersByCity(users, city){
    return users.filter(user => user.city == city)
}

const users = [
    { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
    { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
    { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
    { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
    ];
console.log("Активные пользователи:")
getActiveUsers(users).forEach(element => {
    console.log(element)
});
console.log("Имена всех пользователей:")
getUserNames(users).forEach(element => {
    console.log(element)
});
id = prompt("Введите индекс пользователя.")
console.log("Пользователь под индексом ", id, ": ", findUserByID(users, id))
console.log("Статистика о пользователях: ", getUserStatistics(users))
console.log("Средний возраст: ", getAverageAge(users))
console.log("Пользователи, живущие в москве: ", groupUsersByCity(users, "Moscow"))