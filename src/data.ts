

const ID_BASE:number = 16;

export class Task {
  static tasks:Map<string, Task> = new Map();
  title:string;
  state:boolean;
  
  constructor(title:string, state:boolean) {
    this.title = title;
    this.state = state;
    const id:string = Task.newID();
    Task.tasks.set(id, this);
  }
  
  private static newID():string {
    const max_id:number = Array.from(Task.tasks.keys()).reduce(
      (acc, val) => {
        const vint:number = Number.parseInt(val, ID_BASE);
        return vint > acc ? vint : acc;
      }, 0);
    return (max_id + 1).toString(ID_BASE);
  }

  static getAll():Array<Task> {
    return Array.from(Task.tasks.values());
  }
  
  static getByID(id:string):Task | null {
    if (Task.tasks.has(id))
      return Task.tasks.get(id);
    return null;
  }
  
  /* Returns true on success and false on failure */
  static Remove(id:string):boolean {
    if (!Task.tasks.has(id))
      return false;
    Task.tasks.delete(id);
    return true;
  }
}

