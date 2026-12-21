import type { InputViewProps } from "@elastic/react-search-ui-views"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchIcon, Sparkles } from "lucide-react"
import { use, useCallback } from "react"
import { SearchContext } from "@elastic/react-search-ui"

export function DefaultSearchBox(props: InputViewProps & { clickTryAISearch?: (searchTerm: string) => void }) {
    const searchContext = use(SearchContext)

    const onClickTryAISearch = useCallback(() => {
        if (props.clickTryAISearch) {
            props.clickTryAISearch(searchContext.driver.getState().searchTerm ?? "")
        }
    }, [props, searchContext.driver])

    return (
        <div className="rfs:relative rfs:flex rfs:w-full rfs:max-w-325 rfs:px-3.75 rfs:md:px-8 rfs:flex-col rfs:items-center rfs:gap-4 rfs:md:flex-row">
            <SearchIcon className="rfs:absolute rfs:left-7 rfs:md:left-12 rfs:top-3.5 rfs:size-4 rfs:text-muted-foreground rfs:md:top-auto" />
            <Input {...props.getInputProps()} placeholder="Search for something..." className="rfs:h-11 rfs:pl-10" />
            <div className="rfs:flex rfs:w-full rfs:items-center rfs:md:h-full rfs:md:w-auto rfs:gap-4">
                <Button {...props.getButtonProps()} variant="secondary" className="rfs:grow" size="lg">
                    Search
                </Button>
                {props.clickTryAISearch && (
                    <Button
                        variant="ghost"
                        size="lg"
                        className="rfs:relative rfs:isolate rfs:bg-zinc-900 rfs:text-white rfs:hover:bg-zinc-800 rfs:hover:text-white rfs:transition-all rfs:shadow-[0_0_20px_-6px_rgba(139,92,246,0.55),0_0_36px_-12px_rgba(34,211,238,0.45)] rfs:hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.75),0_0_40px_-10px_rgba(34,211,238,0.6)] rfs:before:absolute rfs:before:-inset-0.5 rfs:before:-z-10 rfs:before:rounded-lg rfs:before:bg-linear-to-r rfs:before:from-cyan-400 rfs:before:via-violet-500 rfs:before:to-pink-500"
                        onClick={onClickTryAISearch}
                    >
                        <Sparkles className="size-4" /> Try AI Search
                    </Button>
                )}
            </div>
        </div>
    )
}
