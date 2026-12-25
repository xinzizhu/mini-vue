const obj = {
    name:'lisi',
    age:21,
    readName(){
        console.log(this.name)
    },
    readAge:()=>{
        this.age //这里的this就是undefined，所以一定报错
    },
    handleReadAge(){
        return ()=>{
            console.log(this.age) //箭头函数的this在定义的时候继承定义处的this
        }
    }
}

const person2 = {
    name: 'zhangsan',
    age: 23,
}


const readName = obj.readName.bind(obj) //不绑定的时候也是报undefined
const readAge = obj.readAge.bind(obj)//bind / call / apply 不能改箭头函数的 this
const handleAge = obj.handleReadAge()

try{
    readName()
    //obj.readAge() //TypeError: Cannot read properties of undefined (reading 'age')
    //readAge()  //TypeError: Cannot read properties of undefined (reading 'age')
    handleAge()
}catch(err){
    console.log("出错了",err)
}

const readNameTwo = obj.readName.bind(person2)

try{
    readNameTwo()
}catch(err){
    console.log("出错了",err)
}