const invitados = [];

invitados.push("Carlos", "Ana", "Diego", "Beatriz");
console.log("Tras push (4 nombres):", invitados);

invitados.unshift("Laura");
console.log("Tras unshift (VIP al inicio):", invitados);

const eliminado = invitados.splice(2, 1);
console.log(`Tras quitar índice 2 (${eliminado}):`, invitados);

const estaPedro = invitados.includes("Pedro");
console.log("¿Está Pedro en la lista?:", estaPedro);

invitados.sort();
console.log("Resultado final ordenado alfabéticamente:", invitados);