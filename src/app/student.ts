export class IStudent {
    id?: number;
    name: string;
    gender: string;
    country: string;
    city: string;
    editing?: boolean;
}

export class Student implements IStudent {
    id = 0;
    name = '';
    gender = 'm';
    country = '';
    city = '';
}