import Image from "next/image";
import Photo from "./img/Rectangle 44 (2).png";

const FlagmanSection = () => {
  return (
    <div className="container my-20 ">
      <div className="flex justify-between items-stretch gap-[4%] max-[767px]:flex-col ">
        <div className="w-[52%] flex flex-col justify-center  max-[767px]:w-full ">
          <h2 className=" text-[47px]  max-w-[652px] text-custom-primary leading-[1.5] max-[500px]:max-w-[295px] max-[400px]:text-[32px] max-[400px]:leading-[100%]  ">
            Флагманское предприятие полиграфической отрасли Кыргызстана
          </h2>
          <p className="block leading-[1.5] mt-[5%] text-[clamp(14px,1.7vw,24px)] max-w-[clamp(708px,1.7vw,340)] max-[767px]:mb-[40px] max-[400px]:max-w-[340px] max-[400px]:my-[30px]">
            Ежедневно здесь издаются тысячи учебников, официальных документов
            государственного значения, а также различные печатные издания,
            которые доставляются потребителям по всей республике. Продукцию
            «Учкун» используют все — от школьников до государственных органов,
            что ещё раз подтверждает общественную значимость предприятия.
          </p>
        </div>
        <div className="relative  w-[44%] max-[767px]:w-full max-[400px]:w-[clamp(350px,1.7vw,450px)]">
          <Image
            src={Photo}
            alt="photo"
            className="w-full h-full object-cover rounded-[20px] max-[767px]:h-[413px] "
          />

          <div className="absolute bottom-[5%] right-[5%] w-[47%] bg-white  rounded-xl p-[19px_28px] max-[767px]:p-[19px_38px] max-[500px]:p-[22px_24px] max-[500px]:w-[254px] ">
            <p className="text-custom-primary text-[18px] leading-[1.3] font-sans  max-[500px]:max-w-[206px] max-[500px]:text-[16px]">
              Качественная печать для важных целей
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlagmanSection;
