import {log,message} from './log.js'
import { sum } from 'lodash-es'
import './style.css'

function main(){
    log(message)
    let res = sum([1,2])
    log(res)
}

main()