class Order{

    id:number
    items:string[]

    constructor(id:number,items:string[]){
        this.id=id
        this.items=items
    }

}

class RestaurantSystem{

    orders:Order[]=[]

    async requestOrder(items:string[]){

        const id=this.orders.length+1

        const order=new Order(id,items)

        this.orders.push(order)

        await this.show("cliente","Solicitar pedido: "+items.join(", "))
        await this.wait()

        await this.show("mesero","Recoger pedido")
        await this.wait()

        await this.show("cocina","Elaborar pedido")
        await this.wait()

        await this.show("mesero","Servir pedido")
        await this.wait()

        await this.show("cliente","Solicitar cuenta")
        await this.wait()

        await this.show("mesero","Pedir cuenta")
        await this.wait()

        await this.show("caja","Calcular total")
        await this.wait()

        const total=items.length*10000

        await this.show("caja","Total a pagar: $"+total)
        await this.wait()

        await this.show("cliente","Pagar pedido")
        await this.wait()

        await this.show("cliente","Pedido finalizado")
    }

    wait(){
        return new Promise(resolve=>setTimeout(resolve,1000))
    }

    show(section:string,message:string){

        const panel=document.getElementById(section)!

        panel.innerHTML+=message+"<br>"

        panel.scrollTop=panel.scrollHeight

        return Promise.resolve()
    }

}

const restaurant=new RestaurantSystem()

function createOrder(){

    const input=document.getElementById("items") as HTMLInputElement

    if(input.value.trim()=="") return

    const items=input.value.split(",")

    restaurant.requestOrder(items)

    input.value=""
}

;(window as any).createOrder=createOrder