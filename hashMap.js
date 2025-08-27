    class HashMap{
        constructor(loadFactor = 0.75, size = 16){
            this.loadFactor = loadFactor;
            this.table = new Array(size);
            this.size = size;
        }
        hash(key){
            let hashValue = 0;
            for(let i = 0; i < key.length; i++ ){
                hashValue = (hashValue + key.charCodeAt(i) * i) % this.size;

            }
            return hashValue;
        }

        set(key , value){
            const index = this.hash(key);
            if(!this.table[index]){
                this.table[index] = [];
            }

            for(let pair of this.table[index]){
                if(pair[0] === key){
                    pair[1] = value;
                    return;
                }
            }
            this.table[index].push([key,value]);
            if (this.length() / this.size > this.loadFactor) {
        this._resize();
    }
        }
        _resize(){
            const oldTable = this.table;
            this.size *=2;
            this.table = new Array(this.size);
            
            for (let bucket of oldTable)
            {
                if(bucket){
                    for(let [k,v] of bucket){
                        const index = hash(key);
                        if(!this.table[index]){
                            this.table[index] = [];
                        }
                        this.table[index].push([k,v]);
                    }
                }
            }

        }

        remove(key){
            const index = this.hash(key);
            if(!this.table[index]) return false;
            for(let i = 0; i < this.table[index].length; i++)
            {
                if(this.table[index][i][0] === key){
                    this.table[index].splice(i, 1);
                return true;
                }
            }
            return false;
            
            
        }
        get(key){
            const index = this.hash(key);
            if(!this.table[index]) return null;
            for(let pair of this.table[index]){
                if(pair[0] ===key){
                    return pair[1];
                }
            }
            return null;
        }
        length(){
            let count = 0;
            for(let keys of this.table){
                if(keys)
                {
                    count +=keys.length;
                    
                }
            }
            return count;
        }
        clear() {
    this.table = new Array(this.size);
    this.count = 0; 
}
        keys(){
            let key = [];
            for(let bucket of this.table){
                if (bucket){
                    for(let [k, v] of bucket){
                        key.push(k);

                    }
                }
            }
            return key;
        }
        values(){
            let values = [];
            for(let bucket of this.table){
                if (bucket){
                    for(let [k, v] of bucket){
                        values.push(v);

                    }
                }
            }
            return values;
        }   
        entries(){
            let arr = [];
            for(let bucket of this.table){
                if (bucket){
                    for(let [k, v] of bucket){
                        
                        arr.push([k,v]);

                    }
                }
            }
            return arr;
        }   
       

    }

    let newHash = new HashMap();
    newHash.set("maria","kuche");
    newHash.clear();
    newHash.set("Ivan","kotka");
    newHash.set("mira","paun");
    newHash.remove("mira");
    newHash.set("keshira","dog");
    newHash.set("keshira","cat");

    console.log(newHash.length());
    console.log(newHash.keys());
    console.log(newHash.values());
    console.log(newHash.entries());
    console.log(newHash.get("Ivan"));