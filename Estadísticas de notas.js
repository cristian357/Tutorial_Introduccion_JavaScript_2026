const estudiantes = [
    { nombre: "Juan", nota: 4.5 },
    { nombre: "Sofia", nota: 2.8 },
    { nombre: "Nicol", nota: 3.9 },
    { nombre: "Alisson", nota: 4.8 },
    { nombre: "Cristian", nota: 3.2 }
];

const notaMasAlta = estudiantes.reduce((max, est) => est.nota > max.nota ? est : max, estudiantes[0]);
console.log(`Estudiante con la nota más alta: ${notaMasAlta.nombre} (${notaMasAlta.nota})`);

const sumaNotas = estudiantes.reduce((sum, est) => sum + est.nota, 0);
const promedioCurso = sumaNotas / estudiantes.length;
console.log(`Promedio general del curso: ${promedioCurso.toFixed(2)}`);

const aprobados = estudiantes.filter(est => est.nota >= 3.0);
console.log("Estudiantes aprobados:", aprobados.map(e => e.nombre));

const algunoReprobo = estudiantes.some(est => est.nota < 3.0);
const todosAprobaron = estudiantes.every(est => est.nota >= 3.0);

console.log(`¿Hay algún estudiante reprobado?: ${algunoReprobo}`);
console.log(`¿Todos los estudiantes aprobaron?: ${todosAprobaron}`);