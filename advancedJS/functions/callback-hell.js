//? Callback hell

const getStudentData = () => {
  setTimeout(() => {
    console.log("Hi,My name is Aryal");
    setTimeout(() => {
      console.log("Hi,My name is Ramesh");
      setTimeout(() => {
        console.log("Hi,My name is Prasad");
        setTimeout(() => {
          console.log("Hi,My name is ...");
          setTimeout(() => {
            console.log("Hi");
            setTimeout(() => {
              console.log("Hi,My");
              setTimeout(() => {
                console.log("Hi,My name");
                setTimeout(() => {
                  console.log("Hi,My name is");
                  setTimeout(() => {
                    console.log("Hi,My name is .");
                    setTimeout(() => {
                      console.log("Hi,My name is ..");
                      setTimeout(() => {
                        console.log("Hi,My name is ...");
                      }, 1000);
                    }, 1000);
                  }, 1000);
                }, 1000);
              }, 1000);
            }, 1000);
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  }, 1000);
};
getStudentData();
