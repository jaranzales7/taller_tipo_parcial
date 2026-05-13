class Empleado {
    constructor(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion) {
        this.cc = cc;
        this.nombres = nombres;
        this.direccion = direccion;
        this.email = email;
        this.telefono = telefono;
        this.sueldoBase = parseFloat(sueldoBase);
        this.tipoEmpleado = tipoEmpleado; // Fijo o Contrato
        this.tipoBonificacion = tipoBonificacion; // A, B o C
    }

    // Método para calcular el sueldo con bonificación según el tipo [cite: 12]
    hallarSueldo() {
        let bonificacion = 0;
        if (this.tipoBonificacion === 'A') bonificacion = 0.10;
        else if (this.tipoBonificacion === 'B') bonificacion = 0.15;
        else if (this.tipoBonificacion === 'C') bonificacion = 0.20;
        
        return this.sueldoBase + (this.sueldoBase * bonificacion);
    }
}

// Clase que extiende de Empleado según el diagrama [cite: 94]
class Contrato extends Empleado {
    constructor(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion, tiempoContrato) {
        super(cc, nombres, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion);
        this.tiempoContrato = tiempoContrato;
    }
}