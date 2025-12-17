<template>
  <header
    class="container lg:pt-[280px] lg:pb-[200px] pt-[180px] pb-[100px] relative z-10 overflow-hidden lg:w-full w-[90%]"
  >
    <div class="container w-100 relative z-10">
      <div
        class="header-content w-full h-full flex flex-col justify-center items-center text-center"
      >
        <h1
          class="text-light lg:text-[46px] text-2xl font-extrabold mt-4 mb-6 intro-title"
          style="line-height: 60px"
        >
          {{ data.title }}
        </h1>

        <p
          class="text-light lg:text-lg text-base mb-10 m-0 p-0 max-w-[75%] text-center"
        >
          {{ data.description }}
        </p>

        <div class="flex lg:flex-row flex-col justify-center content-center items-center gap-2 w-full">
          <nuxt-link
            :to="
              localePath({ path: `/reservation`, query: { ...$route.query } })
            "
            class="btn-shape bg-primaryGradient primary-btn lg:w-[185px] w-full h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center "
          >
            <span class="text-sm font-bold"> تواصلي معنا</span>
          </nuxt-link>

          <nuxt-link
            :to="
              localePath({ path: `/reservation`, query: { ...$route.query } })
            "
            class="btn-shape secondary-border lg:w-[185px] w-full h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center border"
          >
            <span class="text-sm font-bold"> تواصلي معنا</span>
          </nuxt-link>
        </div>
      </div>
    </div>

    <div
      class="hero-img-wrapper absolute top-28 left-0 w-full h-[80%] z-0 rounded-[32px] overflow-hidden"
    >
      <img
        class="w-full h-full object-cover object-center"
        :src="data.image"
        loading="lazy"
        alt=""
      />
    </div>
  </header>
</template>

<script>
import callToAction from "../core/call-to-action.vue";
export default {
  props: {
    data: {
      type: Object,
      default: {},
    },
  },
  components: { callToAction },
};
</script>

<style lang="scss">
header {
  .hero-img-wrapper {
    position: absolute;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, #025d6a 0%, #021d3f 100%);
      opacity: 0.64;
      z-index: 1;
      pointer-events: none;
    }

    img {
      position: relative;
      z-index: 0;
    }
  }
}
.intro-title {
  @media (max-width: 992px) {
    line-height: 40px !important;
  }
}
.intro-desc {
  transition: all 0.3s linear;
  img {
    filter: var(--light-filter);
  }
  &:hover {
    transform: translateY(-10px);
    img {
      filter: var(--primary-filter);
    }
  }
}
</style>
