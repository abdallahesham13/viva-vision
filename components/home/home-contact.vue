<template>
  <div>
    <section
      id="home-contact"
      class="contact-us w-full relative z-10 lg:pt-[50px] lg:pb-[50px] pt-[40px] pb-[40px]"
    >
      <div class="container pt-10 lg:px-0">
        <div :class="is_success ? 'items-center' : ''">
          <div
            class="grid lg:grid-cols-[1fr,1fr] grid-cols-1 lg:gap-20 gap-10 w-full rounded-[32px] lg:px-16 lg:py-16 py-6 px-6 h-full form bg-cover bg-center bg-no-repeat contact-pattern relative"
            style="background-image: url('/img/contact/bg.png')"
            v-if="!is_success"
          >
            <div class="w-full">
              <div class="title flex justify-center items-center">
                <div
                  class="heading w-fit flex items-center content-center justify-center flex-col gap-3 mb-5"
                >
                  <h2 class="text-light lg:text-3xl text-xl font-semibold">
                    إحجز موعدك
                  </h2>
                  <p
                    class="lg:text-base text-xs font-normal text-center text-light"
                  >
                    احجز موعدك في مجمع فيفا فيجن الطبي
                  </p>
                </div>
              </div>
              <form @submit.prevent="handleSubmit" class="form-contain w-full">
                <div
                  class="flex flex-col justify-center items-center content-center"
                >
                  <FormInput
                    placeholder="name"
                    icon="username"
                    name="name"
                    v-model="form['name']"
                    errorName="name"
                    class="mb-3"
                  />
                  <FormInput
                    placeholder="phone"
                    icon="mobile"
                    name="phone"
                    v-model="form['phone']"
                    errorName="phone"
                    type="tel"
                    class="mb-3"
                  />
                  <FormInput
                    placeholder="email"
                    icon="sms"
                    name="email"
                    v-model="form['email']"
                    errorName="email"
                    type="email"
                    class="mb-3"
                  />
                  <FormSelect
                    placeholder="category"
                    icon="services"
                    name="category_id"
                    v-model="form['category_id']"
                    errorName="category_id"
                    :items="homeData.categories"
                    class="mb-3"
                  />
                </div>

                <button
                  type="submit"
                  class="btn-submit w-full h-[50px] mt-5 bg-light flex items-center content-center justify-center text-dark font-bold text-base relative z-10 rounded-[32px] overflow-hidden gap-4"
                  :loading="loading"
                >
                  <span :class="`btn_loading`" v-if="loading"> </span>
                  <span v-else>
                    {{ $i18n.locale === `ar` ? `تواصل معنا ` : `send now` }}
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div class="done-send-form titles text-center mb-5" v-else>
            <div
              class="flex flex-col justify-center items-center content-center text-center gap-4"
            >
              <img
                src="/img/done.svg"
                class="w-16 h-16 object-contain mb-5"
                :alt="$t(`app.title`)"
              />

              <h2 class="lg:text-5xl text-2xl font-extrabold text-dark">
                {{
                  $i18n.locale === `ar`
                    ? ` تم حجز موعد بنجاح`
                    : `your request send successfully`
                }}
              </h2>

              <p class="text-[#808080] text-base font-normal">
                {{
                  $i18n.locale === `ar`
                    ? `سيتم التواصل بكم من خلال فريق فيفا فيجن`
                    : `You will be contacted by the Radwan Complex team.`
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <success-modal v-if="success_model">
      {{
        $i18n.locale === `ar`
          ? ` تم حجز موعد بنجاح`
          : `your request send successfully`
      }}
    </success-modal>
  </div>
</template>

<script>
import FormInput from "../core/FormInput.vue";
import FormSelect from "../core/FormSelect.vue";
import Titles from "../core/heading.vue";
export default {
  props: {
    branches: {
      typeof: Array,
      default: () => [],
    },
  },
  components: {
    Titles,
    FormInput,
    FormSelect,
  },
  data() {
    return {
      loading: false,
      success_model: false,
      is_success: false,
      isOrderProcessed: false,
      source_id: "",
      order_id: "",
      form: {
        category_id: "",
        branch_id: 1,
        name: "",
        phone: "",
        email: "",
      },
      contacts: [
        {
          img: `/img/contact/contact-1.svg`,
          title: this.$t("contact.ourPhone"),
          desc: `920014219 , +20112223090`,
        },
        {
          img: `/img/contact/contact-2.svg`,
          title: this.$t("contact.ourEmail"),

          desc: `info@clevercontract.law`,
        },
        {
          img: `/img/contact/contact-3.svg`,
          title: this.$t("contact.ourLocation"),
          desc: `السعودية - الرياض - شارع الملك بن عبد العزيز`,
        },
      ],
    };
  },
  methods: {
    generateData() {
      const formData = new FormData();
      if (typeof this.form["image"] === "string") {
        delete this.form["image"];
      }
      const loopForm = ["branch_id"];
      for (const key in this.form) {
        if (!loopForm.includes(key)) {
          formData.append(key, this.form[key]);
        }
      }

      formData.append("branch_id", 1);
      formData.append("source_id", this.source_id);

      return formData;
    },

    resetData() {
      for (const key in this.form) {
        this.form[key] = "";
        console.log(this.form[key]);
      }
    },
    async getWhatsappOrder(id) {
      await this.$axios.get(`site/whatsapp_order/${id}`);
    },
    async handleSubmit() {
      this.loading = true;
      try {
        if (this.form.phone.startsWith("0")) {
          this.form.phone = this.form.phone.substring(1);
        }
        const res = await this.$axios.post(`site/order`, this.generateData());
        const { data } = res.data;
        this.getWhatsappOrder(data.id);
        this.success_model = true;
        this.is_success = true;
        this.resetData();

        setTimeout(() => {
          this.success_model = false;
          this.loading = false;
        }, 1500);
      } catch (error) {
        this.loading = false;
      }
    },

    async getSources() {
      const res = await this.$axios.get(`site/sources`);
      const { data } = res.data;
      this.sources = data;
      if (this.$route.query["_source"]) {
        this.handleSource(this.$route.query["_source"]);
      } else {
        this.handleSource("website");
      }
    },

    handleSource(sourceName) {
      const source = this.sources.find((el) => el["identifier"] == sourceName);
      this.source_id = source && source.id;
    },
  },
  mounted() {
    this.getSources();
  },
  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },
};
</script>

<style lang="scss" scoped>
.btn_disabled {
  cursor: not-allowed;
  pointer-events: none;
  opacity: 0.5;
}
.btn-submit {
  img {
    filter: var(--primary-filter);
  }
  .btn_loading {
    width: 30px;
    aspect-ratio: 1;
    border-radius: 50%;
    border: 3px solid var(--light);
    animation: l20-1 0.8s infinite linear alternate, l20-2 1.6s infinite linear;
  }
  &:hover {
    span {
      animation: storm 0.5s linear both;
    }
    .btn_loading {
      border: 3px solid var(--primary);
    }
  }
}
@keyframes l20-1 {
  0% {
    clip-path: polygon(50% 50%, 0 0, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%);
  }
  12.5% {
    clip-path: polygon(
      50% 50%,
      0 0,
      50% 0%,
      100% 0%,
      100% 0%,
      100% 0%,
      100% 0%
    );
  }
  25% {
    clip-path: polygon(
      50% 50%,
      0 0,
      50% 0%,
      100% 0%,
      100% 100%,
      100% 100%,
      100% 100%
    );
  }
  50% {
    clip-path: polygon(
      50% 50%,
      0 0,
      50% 0%,
      100% 0%,
      100% 100%,
      50% 100%,
      0% 100%
    );
  }
  62.5% {
    clip-path: polygon(
      50% 50%,
      100% 0,
      100% 0%,
      100% 0%,
      100% 100%,
      50% 100%,
      0% 100%
    );
  }
  75% {
    clip-path: polygon(
      50% 50%,
      100% 100%,
      100% 100%,
      100% 100%,
      100% 100%,
      50% 100%,
      0% 100%
    );
  }
  100% {
    clip-path: polygon(
      50% 50%,
      50% 100%,
      50% 100%,
      50% 100%,
      50% 100%,
      50% 100%,
      0% 100%
    );
  }
}
.contact-us {
  .contact-data {
    width: 100%;
    // position: absolute;
    bottom: 0;
    left: 0;
    border-radius: 40px;
    overflow: hidden;
    padding: 20px;
    background-color: var(--secondary-color);
    z-index: 99;

    @media (max-width: 992px) {
      padding: 20px 10px;
      border-radius: 20px;
    }

    li {
      width: 100%;
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0px !important;
      }

      .data-contain {
        width: 100%;
        display: flex;
        justify-content: space-between;
        transition: all 0.3s linear;

        img {
          width: 40px;
          height: 40px;
          object-fit: contain;

          @media (max-width: 992px) {
            width: 30px;
            height: 30px;
          }
        }

        .data {
          width: calc(100% - 55px);

          p {
            color: var(--light-color);
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 5px;

            @media (max-width: 992px) {
              font-size: 14px;
            }
          }

          .item {
            color: #c0c7c3;
            font-size: 20px;
            font-weight: 900;
            display: inline-block;

            &.margin {
              margin: 0px 5px;
            }

            @media (max-width: 992px) {
              font-size: 15px;
            }
          }
        }

        &:hover {
          transform: translateY(-10px);

          img {
            animation: tada 0.3s linear;
          }
        }
      }
    }
  }

  .form-contain {
    box-shadow: 0px 0px 0px transparent;

    .form-group {
      img {
        filter: var(--primary-filter);
      }

      input,
      select {
        background: var(--light) !important;
        &::placeholder {
          color: #646464 !important ;
          font-size: 15px;
          font-weight: 500;
        }
      }

      &:hover {
        img {
          filter: var(--primary-filter);
        }

        input,
        select {
          border-color: var(--primary);
        }
      }
    }

    button {
      &::after,
      &::before {
        content: "";
        position: absolute;
        width: 0px;
        height: 100%;
        top: 0;
        background-color: #fff;
        z-index: -1;
        transition: all 0.3s linear;
      }

      &::after {
        left: 0;
      }

      &::before {
        right: 0px;
      }

      &:hover {
        color: var(--primary);
        &::after,
        &::before {
          width: 50%;
        }
      }
      &:hover img {
        filter: var(--primary-filter);
      }
    }
  }
  .map-contain {
    position: relative;
    &::after {
      content: "";
      position: absolute;
      width: 180px;
      height: 140px;
      top: 0;
      left: 0;
      z-index: 9;
      background: url("/img/icons/doctor_icon.svg") no-repeat center center /
        contain;
      opacity: 0.1;
      transition: all 0.3s linear;
    }
  }
}
.contact-pattern {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    width: 435px;
    height: 100%;
    top: 0;
    left: 64px;
    z-index: 9;
    background: url("/img/contact/pattern.svg") no-repeat center center /
      contain;
    opacity: 1;
    transition: all 0.3s linear;
    animation: translateY 1s linear infinite alternate;
  }
}

html[dir="ltr"] .contact-img {
  animation: translateXR 2s linear infinite alternate !important;
}
</style>
