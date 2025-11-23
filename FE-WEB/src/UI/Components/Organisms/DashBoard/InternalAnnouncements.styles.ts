import styled from 'styled-components';

const InternalAnnouncementSlider = styled.div`
  .internal-announcement-slider {
    width: 750px;
    padding: 1.5rem;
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
        bottom: 0;
        left: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 0.75rem;

        .arrow {
          height: 3rem;
          width: 3rem;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #4b8cc7;
          border-radius: 12.5rem;
          transform: rotate(90deg);
          cursor: pointer;
        }
      }

      .swiper {
        position: static;
        width: 100%;
        height: 500px;
        border-radius: 0;
        padding-left: 65px;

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
          }
        }
      }

      .swiper-pagination {
        position: absolute;
        left: 0;
        top: 0;
        width: 3rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        flex-direction: column;
        transform: none;

        .swiper-pagination-bullet {
          background-color: #a6a29f;
          width: 0.375rem;
          height: 0.375rem;
          border-radius: 50%;
          opacity: 1;
          margin: 0;
          transition: 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          position: relative;
          background-color: #1f619b;
          width: 1rem;
          height: 1rem;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 0.6rem;
            height: 0.6rem;
            border-radius: 50%;
            border: 3px solid #ffffff;
          }
        }
      }
    }
  }
`;

export default InternalAnnouncementSlider;
