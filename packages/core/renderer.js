function createElement(tag){
    return document.createElement(tag)
}

function createText(text){
    return document.createTextNode(text)
}

function setAttribute(element, key, oldValue, nextValue){
    if(nextValue == null){
        element.removeAttribute(key)
    }else{
        element.setAttribute(key, nextValue)
    }
}

function insert(child, parent){
    parent.appendChild(child)
}

function remove(child,parent){
    parent.removeChild(child)
}
    

export function mountElement(subTree, container){
    const { tag, props, children } = subTree

    const element = createElement(tag)
    subTree.el = element

    for(const key in props){
        setAttribute(element, key, null, props[key])
    }

    if(typeof children === 'string'){
        insert(createText(children), element)
    }else if(Array.isArray(children)){
        for(const child of children){
            mountElement(child, element)
        }
    }else{
        insert(createText(String(children)), element)
    }
    insert(element, container)
}

export function diff(n1, n2){
    const { tag: n1Tag, props: n1Props, children: n1Children } = n1
    const { tag: n2Tag, props: n2Props, children: n2Children } = n2
    if(n1Tag !== n2Tag){
        n1.el.replaceWith(createElement(n2Tag))
    }else{
        if(n2Props){
            for(const key in n2Props){
                if(n1Props[key] !== n2Props[key]){
                    setAttribute(n1.el, key, n1Props[key], n2Props[key])
                }
            }
        }
        if(n1Props){
            for(const key in n1Props){
                if(!(key in n2Props)){
                    setAttribute(n1.el, key, n1Props[key], null)
                }
            }
        }
    }
    // 处理子节点
    // 1、srting ->string
    // 2、array ->string
    // 3、string ->array
    // 4、array ->array
    if(typeof n1Children === 'string'){
        if(typeof n2Children === 'string'){
            if(n1Children !== n2Children){
                n1.el.textContent = n2Children
            }
        }else if(Array.isArray(n2Children)){
            n1.el.textContent = ''
            for(const child of n2Children){
                mountElement(child, n1.el)
            }
        }
    }else if(Array.isArray(n1Children)){
        if(typeof n2Children === 'string'){
            n1.el.textContent = n2Children
        }else if(Array.isArray(n2Children)){
            const commonLength = Math.min(n1Children.length, n2Children.length)
            for(let i = 0; i < commonLength; i++){
                diff(n1Children[i], n2Children[i])
            }
            for(let i = commonLength; i < n2Children.length; i++){
                mountElement(n2Children[i], n1.el)
            }
            for(let i = commonLength; i < n1Children.length; i++){
                remove(n1.el.children[i], n1.el)
            }
        }
    }else{
        n1.el.textContent = String(n2Children)
    }
    n2.el = n1.el
}