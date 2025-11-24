import styled from 'styled-components';

const EmployeeSpotlightSlider = styled.div`
  .employee-spotlight-slider {
    width: 100%;
    padding: 1rem;
    padding-bottom: 2.375rem;
    background-color: #ffffff;
    border: 1px solid #000;
    float: right;

    .slider-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 1rem;
      margin-bottom: 1.875rem;
      border-bottom: 1px solid #e6e7f2;

      .slider-title {
        color: #164772;
        font-size: 1.25rem;
        font-style: normal;
        font-weight: 700;
        line-height: 28px;
      }

      .slider-view-all {
        color: #1f619b;
        font-size: 1rem;
        font-style: normal;
        font-weight: 400;
        line-height: 1.5rem;
      }
    }

    .slider-wrapper {
      position: relative;
      margin: auto;

      .swiper-navigation {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-direction: row;
        gap: 0.75rem;
        width: 100%;
        z-index: 1000;

        .arrow {
          height: 3rem;
          width: 3rem;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #4b8cc7;
          border-radius: 12.5rem;
          cursor: pointer;
        }
      }

      .swiper {
        position: static;
        width: 100%;
        height: 350px;
        border-radius: 0;

        .swiper-wrapper {
          .swiper-slide {
            background-color: #f87171;
            height: 18.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            font-size: 1.25rem;
            font-weight: 700;

            transition: transform 0.4s ease;
            transform: scale(0.7);

            &.swiper-slide-active {
              transform: scale(1);
            }

            &.swiper-slide-next,
            &.swiper-slide-prev {
              transform: scale(0.85);
            }
          }
        }
      }

      .swiper-pagination {
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translate(-50%, -50%);
        width: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;

        .swiper-pagination-bullet {
          background-color: #b0a0c8;
          width: 0.625rem;
          height: 0.625rem;
          border-radius: 12.5rem;
          opacity: 1;
          margin: 0;
          transition: 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background-color: #502c84;
          width: 4.375rem;
          height: 0.625rem;
        }
      }
    }
  }
`;

export default EmployeeSpotlightSlider;
