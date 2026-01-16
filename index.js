const lis = document.querySelectorAll("ol>li");

const div = document.querySelector("div");
console.log(div);

const countries = {
  italy: "it",
  japan: "jp",
  usa: "us",
  brazil: "br",
  ukraine: "ua",
};

for (const li of lis) {
  li.addEventListener("click", () => {
    console.log("ckick");
    const country = li.textContent;
    const code = countries[country];
    // let code = "";
    // switch (country) {
    //   case "italy":
    //     code = "it";
    //     break;
    //   case "japan":
    //     code = "jp";
    //     break;
    //   case "usa":
    //     code = "us";
    //     break;
    //   case "brazil":
    //     code = "br";
    //     break;
    //   case "ukraine":
    //     code = "ua";
    //     break;

    //   default:
    //     break;
    // }
    console.log(code);
    div.style.backgroundImage = `url(https://flagcdn.com/256x192/${code}.png)`;
    div.textContent = "";
  });
}

// https://flagcdn.com /300x200 /ua .png

// it, ua, br, us, jp
