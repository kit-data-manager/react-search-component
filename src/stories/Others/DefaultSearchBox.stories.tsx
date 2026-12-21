import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { DefaultSearchBox } from "@/components/search/DefaultSearchBox"
import { SearchContext } from "@elastic/react-search-ui"

const onSearch = fn()

const meta = {
    component: DefaultSearchBox,
    decorators: [
        (Story) => (
            <div className="rfs:w-[960px] rfs:max-w-full rfs:p-8">
                <SearchContext
                    value={{
                        driver: {
                            // @ts-expect-error Incomplete specification
                            getState() {
                                return { searchTerm: "test" }
                            }
                        }
                    }}
                >
                    <Story />
                </SearchContext>
            </div>
        )
    ],
    args: {
        getAutocomplete: () => <></>,
        getInputProps: () => ({ defaultValue: "" }),
        getButtonProps: () => ({ onClick: onSearch })
    }
} satisfies Meta<typeof DefaultSearchBox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    play: async ({ canvas, userEvent }) => {
        const input = canvas.getByRole("textbox")
        await userEvent.type(input, "climate")
        expect(input).toHaveValue("climate")

        await userEvent.click(canvas.getByRole("button", { name: "Search" }))
        expect(onSearch).toHaveBeenCalled()
    }
}

export const WithAISearch: Story = {
    args: {
        clickTryAISearch: () => alert("Click Try AI Search")
    },
    play: async ({ canvas, userEvent }) => {
        const input = canvas.getByRole("textbox")
        await userEvent.type(input, "climate")
        expect(input).toHaveValue("climate")

        await userEvent.click(canvas.getByRole("button", { name: "Search" }))
        expect(onSearch).toHaveBeenCalled()

        expect(canvas.getByRole("button", { name: "Try AI Search" })).toBeVisible()
    }
}
