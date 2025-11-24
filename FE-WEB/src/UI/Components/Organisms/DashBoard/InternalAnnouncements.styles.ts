import styled from 'styled-components';

const InternalAnnouncementSlider = styled.div`
  .internal-announcement-slider {
    // width: 100%;
    // padding: 1.5rem;
    // background-color: #ffffff;
    // border: 1px solid #000;

    .slider-header {
      // display: flex;
      // align-items: center;
      // justify-content: space-between;
      // padding-bottom: 1rem;
      // margin-bottom: 1.875rem;
      // border-bottom: 1px solid #e6e7f2;

      .slider-title {
        // color: #164772;
        // font-size: 1.25rem;
        // font-style: normal;
        // font-weight: 700;
        // line-height: 28px;
      }

      .slider-view-all {
        // color: #1f619b;
        // font-size: 1rem;
        // font-style: normal;
        // font-weight: 400;
        // line-height: 1.5rem;
      }
    }

    .slider-wrapper {
      // position: relative;
      // margin: auto;

      .swiper-navigation {
        // position: absolute;
        // bottom: 0;
        // left: 0;
        // display: flex;
        // align-items: center;
        // justify-content: center;
        // flex-direction: column;
        // gap: 0.75rem;

        .arrow {
          // height: 3rem;
          // width: 3rem;
          // font-size: 1.5rem;
          // display: flex;
          // align-items: center;
          // justify-content: center;
          // border: 1px solid #4b8cc7;
          // border-radius: 12.5rem;
          // transform: rotate(90deg);
          // cursor: pointer;
        }
      }

      .swiper {
        // position: static;
        // width: 100%;
        // height: 500px;
        // border-radius: 0;
        // padding-left: 65px;

        .swiper-wrapper {
          .swiper-slide {
            // background-color: #ffffff;
            // height: 18.75rem;
            // display: flex;
            // align-items: center;
            // justify-content: center;
            // color: #ffffff;
            // font-size: 1.25rem;
            // font-weight: 700;

            .slider-data {
              // display: flex;
              // height: 100%;
              // width: 100%;
              // gap: 16px;

              .slider-img {
                // position: relative;
                // display: flex;
                // align-items: flex-end;
                // padding: 34px 24px;
                // width: 45%;

                &:before {
                  content: '';
                  position: absolute;
                  bottom: 0;
                  right: 0;
                  width: 0;
                  height: 0;
                  border-top: 50px solid transparent;
                  border-right: 50px solid #ffffff;
                }

                .content {
                  // display: flex;
                  // flex-direction: column;
                  // align-items: flex-start;
                  // gap: 20px;
                  // width: 90%;

                  .date {
                    // color: #ffffff;
                    // font-size: 12px;
                    // font-style: normal;
                    // font-weight: 400;
                    // line-height: 16px;
                  }

                  .title {
                    // color: #ffffff;
                    // font-size: 24px;
                    // font-style: normal;
                    // font-weight: 700;
                    // line-height: 32px;
                  }

                  button {
                    // background-color: #2574bb;
                    // color: #edf4fb;
                    // font-size: 14px;
                    // font-style: normal;
                    // font-weight: 700;
                    // line-height: 24px;
                    // display: flex;
                    // min-width: 96px;
                    // padding: 8px 16px;
                    // justify-content: center;
                    // align-items: center;
                    // gap: 8px;
                  }
                }
              }

              .slider-content {
                // width: 53%;

                img {
                  // margin-bottom: 24px;
                }

                .content {
                  // color: #404042;
                  // font-size: 16px;
                  // font-style: normal;
                  // font-weight: 400;
                  // line-height: 24px;
                  // display: -webkit-box;
                  // -webkit-line-clamp: 10;
                  // -webkit-box-orient: vertical;
                  // overflow: hidden;
                }
              }
            }
          }
        }
      }

      .swiper-pagination {
        // position: absolute;
        // left: 0;
        // top: 0;
        // width: 3rem;
        // display: flex;
        // align-items: center;
        // justify-content: space-between;
        // gap: 0.75rem;
        // flex-direction: column;
        // transform: none;

        // .swiper-pagination-bullet {
        //   background-color: #a6a29f;
        //   width: 0.375rem;
        //   height: 0.375rem;
        //   border-radius: 50%;
        //   opacity: 1;
        //   margin: 0;
        //   transition: 0.3s ease;
        // }

        // .swiper-pagination-bullet-active {
        //   position: relative;
        //   background-color: #1f619b;
        //   width: 1rem;
        //   height: 1rem;

        //   &::before {
        //     content: '';
        //     position: absolute;
        //     top: 50%;
        //     left: 50%;
        //     transform: translate(-50%, -50%);
        //     width: 0.6rem;
        //     height: 0.6rem;
        //     border-radius: 50%;
        //     border: 3px solid #ffffff;
        //   }
        // }
      }
    }
  }
`;

export default InternalAnnouncementSlider;
