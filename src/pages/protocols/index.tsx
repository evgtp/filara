import { useEffect, type FC } from "react";
// some test 1
// some test 2

import "./protocols.style.scss";

const ProtocolsPage: FC = () => {
   const test = () => {
      console.log("test function");
   };

   useEffect(() => {
      test();
   }, []);

   return (
      <div className="container">
         <h1 className="container__title">ProtocolsPage</h1>
         <p className="container__paragraph">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla
            voluptate quidem consectetur fugit quo, dolore neque tempora rem
            ipsum dicta odio perspiciatis laborum ad, animi aut esse, deleniti
            veritatis praesentium. Consequatur quibusdam a tempora facere, atque
            animi quidem, iure perferendis, delectus debitis dolor molestiae eum
            perspiciatis. Nesciunt delectus eum quaerat aperiam atque
            voluptatem, cupiditate inventore amet, neque assumenda impedit
            eaque? Fuga, laboriosam! Repudiandae accusantium omnis aperiam odit
            vero ab explicabo expedita veniam laborum esse odio neque
            necessitatibus impedit cumque et, ratione nesciunt pariatur
            consequatur nisi natus nostrum, optio aspernatur voluptatum?
            Laudantium nam suscipit corporis iure perferendis, molestias tempora
            perspiciatis magni beatae? Saepe quis minima ratione doloribus
            commodi nulla facere repellat fuga. Repellat cupiditate quod debitis
            commodi cum, tempore eius dignissimos! Ipsa dolores modi iste porro
            vel! Facilis, atque. Odio nam magni, tempore fugit sapiente ad
            expedita nostrum tempora nulla voluptate, quaerat, laudantium
            similique doloremque! Voluptatibus voluptates aspernatur assumenda
            laboriosam dolor. Harum necessitatibus totam debitis similique
            maxime, sequi soluta dolore quaerat omnis quo. Quod, aliquam quis
            eveniet quidem, corrupti repudiandae nobis unde architecto eius
            asperiores explicabo doloribus. Saepe error illo aperiam. Quas
            sapiente esse ab molestiae ut at ullam nihil expedita laboriosam
            earum aspernatur dolore ex soluta, assumenda enim error quasi
            laborum, natus maxime neque tenetur! Ut voluptas neque veritatis
            ipsa. Nihil, alias atque. Molestias aliquam vero nostrum ea.
            Eveniet, nobis neque quis porro maiores sint, commodi aliquid
            impedit sapiente, beatae minus odio voluptatibus rem a nihil error
            nesciunt cupiditate pariatur. Nulla aperiam consequuntur sint
            ducimus laboriosam quae quasi? Voluptate autem iusto impedit omnis,
            sunt sapiente fugiat vero ex quibusdam. Deleniti animi quia fugit
            odio iste, non deserunt error. Incidunt, dignissimos. Quasi
            asperiores dolore quod repellendus reprehenderit vel iusto nulla,
            consequuntur ea ipsa soluta, quos ducimus consectetur dicta
            doloribus optio. Nesciunt deserunt accusamus repellat aut doloremque
            dolore hic illo sapiente amet.
         </p>
      </div>
   );
};

export default ProtocolsPage;
