<template>
  <div class="flex flex-col gap-8 pt-12 pb-4 items-center">
    <div
      class="flex flex-col gap-7 content-center justify-center text-center m-5 w-[70%] self-center"
    >
      <p class="text-5xl font-[lexend] font-semibold text-[#0D2244]">
        We’re Here to Help!
      </p>
      <p class="text-[16px] font-[lexend] font-medium text-[#0F132499]">
        Have questions, feedback, or partnership inquiries? Reach out to us, and
        our team will be happy to assist.
      </p>
    </div>

    <div
      class="w-[45%] px-6 py-8 rounded-[8px] flex flex-col gap-7 bg-white my-10"
    >
      <div class="flex flex-row justify-between">
        <div
          class="text-[14px] font-[inter] font-normal text-[#14151A] flex flex-col gap-2 w-[48%]"
        >
          <p>First Name</p>
          <input
            style="border: 1px solid #dee0e3"
            class="rounded-xl px-3 py-2 outline-0 w-[100%]"
            placeholder="First name"
          />
        </div>
        <div
          class="text-[14px] font-[inter] font-normal text-[#14151A] flex flex-col gap-2 w-[48%]"
        >
          <p>Last Name</p>
          <input
            style="border: 1px solid #dee0e3"
            class="rounded-xl px-3 py-2 outline-0 w-[100%]"
            placeholder="Last name"
          />
        </div>
      </div>

      <div
        class="text-[14px] font-[inter] font-normal text-[#14151A] flex flex-col gap-2"
      >
        <p>Email</p>
        <input
          style="border: 1px solid #dee0e3"
          class="rounded-xl px-3 py-2 outline-0 w-[100%]"
          placeholder="Last name"
        />
      </div>

      <div
        class="text-[14px] font-[inter] font-normal text-[#14151A] flex flex-col gap-2"
      >
        <p>Phone number</p>
        <input
          style="border: 1px solid #dee0e3"
          class="rounded-xl px-3 py-2 outline-0 w-[100%]"
          placeholder="Last name"
        />
      </div>

      <div
        class="text-[14px] font-[inter] font-normal text-[#14151A] flex flex-col gap-2"
      >
        <p>Message</p>
        <textarea
          style="border: 1px solid #dee0e3"
          class="rounded-xl px-3 py-2 outline-0 w-[100%]"
          placeholder="Leave us a message"
        ></textarea>
      </div>

      <button
        class="px-2 py-2 bg-[#133A9A] rounded-xl font-[lexend] text-white text-[14px]"
      >
        Send Message
      </button>
    </div>

    <div class="flex flex-row justify-between gap-10 mb-10">
      <div
        class="flex flex-col justify-center items-center gap-4 rounded-[8px] bg-white px-15 py-7 shadow-md shadow-[#14151A]/5"
      >
        <img src="~/assets/icons/general/envelope.svg" />
        <p class="text-[20px] font-[lexend] font-medium text-[#0D2244]">
          Email
        </p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          Our friendly team is here to help.
        </p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          info@flamestarcapital.com
        </p>
      </div>

      <div
        class="flex flex-col justify-center items-center gap-4 rounded-[8px] bg-white px-15 py-7 shadow-md shadow-[#14151A]/5"
      >
        <img src="~/assets/icons/general/location.svg" />
        <p class="text-[20px] font-[lexend] font-medium text-[#0D2244]">
          Office
        </p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          Come say hello at our office HQ.
        </p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          9A, Oki lane Mende. Lagos
        </p>
      </div>

      <div
        class="flex flex-col justify-center items-center gap-4 rounded-[8px] bg-white px-15 py-7 shadow-md shadow-[#14151A]/5"
      >
        <img src="~/assets/icons/general/chat-dots.svg" />
        <p class="text-[20px] font-[lexend] font-medium text-[#0D2244]">Chat</p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          Monday to friday, from 8am - 6pm
        </p>
        <p class="text-[16px] font-[inter] font-light text-[#667085]">
          9A, Oki lane Mende. Lagos
        </p>
      </div>
    </div>

    <Portfolios />

    <SubscribeToNewsletter class="w-[90%]" />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
