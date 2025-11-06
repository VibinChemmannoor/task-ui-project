import Style from "./banner.module.scss";
const Banner = () => {
  return (
    <div className={Style.banner}>
      <div className={Style.content}>
        <h1>Step Into the future with AI - Driven excellence</h1>
        <p>
          Dive into the ai driven excellence and begin codding with smart work.
          improve speen and optimizatoion
        </p>
      </div>
      <div className={Style.imageWrapper}>
        <image className={Style.bannerImg} alt="banner image"></image>
      </div>
    </div>
  );
};

export default Banner;
