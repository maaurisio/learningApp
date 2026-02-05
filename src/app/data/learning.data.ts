import { Learning } from '../models/learning.model';

export const learningData: Learning = {
    courses: [
        {
            id: 1,
            name: 'Introduction to TypeScript',
            students: [
                { id: 1, identifier: 1001, name: 'Alice', surname: 'Johnson' },
                { id: 2, identifier: 1002, name: 'Bob', surname: 'Smith' },
                { id: 3, identifier: 1003, name: 'Charlie', surname: 'Brown' },
                { id: 4, identifier: 1004, name: 'Diana', surname: 'Prince' },
            ]
        }
    ]
};
