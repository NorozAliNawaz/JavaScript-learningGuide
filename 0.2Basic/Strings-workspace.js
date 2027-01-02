const First_obj  = {
    names: ["Zen", "Bachafish"],
    age: 17,

    bio: function() {
        console.log(`my name is ${this.names[1]} and i am ${this.age} old! `);
    },

    introduction: function() {
        console.log(`hello! i am ${this.names[0]}`);
        
    }
};

First_obj.introduction()