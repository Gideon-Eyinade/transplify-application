<!-- <template>
  <div class="flex flex-col gap-8" style="padding-top: 5rem">
    <div
      class="flex flex-col gap-7 content-center justify-center text-center m-5 w-[70%] self-center"
    >
      <p class="text-5xl font-[lexend] font-semibold text-[#0D2244]">
        Start Investing Today <br />
        Your Financial Future Starts Now
      </p>
      <p class="text-[16px] font-[lexend] font-medium text-[#0F132499]">
        Diversified Investment Options Tailored to Your Needs.
      </p>

      <div class="flex flex-row gap-2.5 self-center">
        <input
          placeholder="  Enter your email "
          class="rounded-xl"
          style="
            border: 1px solid #dee0e3 !important;
            box-shadow: 0px 1px 2px 0px #14151a0d;
            color: #0f132499;
          "
        />
        <NuxtLink
          to="/"
          class="rounded-xl bg-[#1056AE] text-[#ffffff] font-medium flex flex-col align-middle justify-center text-center get-started"
        >
          Get Started
        </NuxtLink>
      </div>
    </div>

    <div class="flex justify-center items-center mx-[7rem] my-[3rem]">
      <img src="~/assets/images/invest-dashboard.png" class="object-contain" />
    </div>

    <InvestWithConfidence />

    <InvestmentOptions />

    <Portfolios style="margin-top: 2rem" />

    <SubscribeToNewsletter />
  </div>
</template>
<script setup lang="ts"></script>

<style scoped>
.page--container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-top: 3rem;
}

input {
  border: 2px solid #dee0e3;
  box-shadow: 0px 1px 2px 0px #14151a0d;
  color: #0f132499;
  font-family: "Lexend";
  outline: none;
  font-weight: 600;
  padding: 10px 12px !important;
}

.get-started {
  padding: 10px 12px !important;
}

::placeholder {
  color: #0f132499;
}

.get-started:hover {
  transition: 0.4s ease-in-out;
  background: #2d84ef;
  color: #ffffff;
}
</style> -->

<template>
  <div class="flex flex-col gap-6 md:gap-8 pt-12 md:pt-20 px-4 sm:px-6 lg:px-8">
    <div
      class="flex flex-col gap-4 md:gap-7 items-center text-center w-full max-w-4xl mx-auto"
    >
      <h1
        class="text-3xl sm:text-4xl md:text-5xl font-[lexend] font-semibold text-[#0D2244] leading-tight"
      >
        Start Investing Today <br class="hidden sm:block" />
        Your Financial Future Starts Now
      </h1>
      <p
        class="text-sm sm:text-base md:text-[16px] font-[lexend] font-medium text-[#0F132499] max-w-2xl"
      >
        Diversified Investment Options Tailored to Your Needs.
      </p>

      <div class="flex flex-col sm:flex-row gap-2.5 w-full max-w-md">
        <input
          placeholder="Enter your email"
          class="w-full rounded-xl border border-[#dee0e3] shadow-sm text-[#0F132499] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1056AE] focus:border-transparent"
        />
        <NuxtLink
          to="/"
          class="rounded-xl bg-[#1056AE] text-white font-medium px-6 py-3 text-center hover:bg-[#2d84ef] transition-colors duration-300 whitespace-nowrap"
        >
          Get Started
        </NuxtLink>
      </div>
    </div>

    <div
      class="flex justify-center px-2 sm:px-4 md:px-7 lg:px-16 my-6 md:my-12"
    >
      <img
        src="~/assets/images/invest-dashboard.png"
        class="object-contain w-full max-w-6xl"
        alt="Investment dashboard preview"
      />
    </div>

    <InvestWithConfidence />
    <InvestmentOptions />
    <Portfolios class="mt-6 md:mt-12" />
    <SubscribeToNewsletter />
  </div>
</template>

<!-- <script setup lang="ts"></script>

<style scoped>
@supports (font-variation-settings: normal) {
  .font-[lexend] {
    font-family: "Lexend var", sans-serif;
  }
}

::placeholder {
  color: #0f132499;
  opacity: 1; /* Firefox */
}
</style> -->
