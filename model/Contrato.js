/**
 * Clase Contrato que extiende de Empleado
 * Representa a los empleados que tienen un tiempo definido de vinculación.
 */
class Contrato extends Empleado {
    constructor(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion, tiempoContrato) {
        // 'super' llama al constructor de la clase padre (Empleado)
        super(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion);
        
        // Atributo específico de esta clase según el diagrama
        this.tiempoContrato = tiempoContrato; 
    }

    // Si el ejercicio requiere una lógica de sueldo distinta para contratistas, 
    // puedes sobrescribir el método aquí:
    hallarSueldo() {
        // Ejemplo: Al de contrato no se le da bonificación completa o tiene un recargo
        let sueldoCalculado = super.hallarSueldo();
        console.log(`Calculando sueldo para contrato de ${this.tiempoContrato} meses`);
        return sueldoCalculado;
    }
}