<template>
  <div class="flex flex-col gap-8 pt-12 pb-4 items-center">
    <div class="flex flex-col gap-5 items-center">
      <p class="text-2xl font-[lexend] font-semibold text-[#133A9A]">FAQS</p>
      <p class="text-5xl font-[inter] font-semibold text-[#0D2244]">
        Frequently Asked Questions
      </p>
      <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
        Search here to get answers to your questions
      </p>

      <div class="flex flex-row gap-2.5 self-center bg-[#FFFFFF] px-3 py-2">
        <img src="~/assets/icons/general/search.svg" />
        <input
          placeholder="Search"
          class="rounded-[4px] border-none outline-0 text-[14px]"
        />
      </div>
    </div>

    <div class="flex gap-12 mx-[7rem] my-[7rem]">
      <div
        class="flex flex-col gap-4 text-[18px] font-normal text-[#0F132499] w-[40%] font-[lexend] cursor-pointer"
      >
        <div class="text-[#000000] bg-[#E2ECFC] px-5 py-3 rounded-[12px]">
          General
        </div>
        <div class="px-5 rounded-[12px]">Products</div>
        <div class="px-5 rounded-[12px]">Account Management</div>
        <div class="px-5 rounded-[12px]">Regulatory</div>
        <div class="px-5 rounded-[12px]">Troubleshooting</div>
        <div class="px-5 rounded-[12px]">Privacy</div>
      </div>

      <div>
        <div>
          <div
            class="pb-5 text-xl font-[lexend] font-normal text-[#14151A]"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            General
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What types of investments do you offer?
              </p>
              <img
                src="~/assets/icons/general/minus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p>
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What is the minimum investment amount?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                How can I open an account with Flamestar Capital Limited?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What are the risks involved in investing?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                How do I contact customer support?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What types of investments do you offer?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
        </div>

        <div>
          <div
            class="pt-10 py-3 text-xl font-[lexend] font-normal text-[#14151A]"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            Products
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What are the key features and benefits of [Investment Product]?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What is the interest rate/return on [Investment Product]?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                What is the investment term for [Investment Product]?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
          <div
            class="py-4 flex flex-col gap-2"
            style="border-bottom: 0.5px solid #c8cad0"
          >
            <div class="flex flex-row justify-between items-start">
              <p class="text-[16px] font-[lexend] font-normal text-[#14151A]">
                How do I make a withdrawal from my [Investment Product] account?
              </p>
              <img
                src="~/assets/icons/general/plus.svg"
                class="h-5 w-3 cursor-pointer"
              />
            </div>
            <!-- <p class="text-[16px] font-[lexend] font-light text-[#0F132499]">
              We offer a range of investment options to suit diverse needs and
              risk tolerances, including Asset Management, Fixed Deposits,
              Commercial Papers, USD/Euro Bonds, Savings accounts, and Treasury
              Bills. Visit our Investment Options page for details.
            </p> -->
          </div>
        </div>
      </div>
    </div>

    <Portfolios />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
