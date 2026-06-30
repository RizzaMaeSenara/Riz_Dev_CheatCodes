export const cssData = `
    <div style="background: rgba(52, 211, 153, 0.1); border-left: 4px solid #34d399; padding: 1rem; margin-bottom: 2rem; border-radius: 4px; font-size: 0.95rem; line-height: 1.5; color: #cbd5e1;">
        <strong>CSS (Cascading Style Sheets):</strong> Used strictly for <strong>presentation, layout alignment, and visual aesthetics</strong>. It takes the naked HTML skeleton and transforms it using properties for coordinate positioning (Flexbox/Grid), sizing adjustments, typography mechanics, visual shadows, color palettes, and fluid state changes.
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Standard CSS Starter Boilerplate</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>* {\n  margin: 0; /* Wipes off default browser space padding margin values layout leaks */\n  padding: 0; /* Clear out internal default cell cushioning values */\n  box-sizing: border-box; /* Includes borders inside element width metrics calculations */\n}\n\nbody {\n  font-family: sans-serif; /* Sets universally clean default visual letter layouts across devices */\n  background-color: #0f172a; /* Baselines modern dark blue tone palette base canvas theme */\n  color: #ffffff; /* Floats base legible text content color values as plain white */\n  line-height: 1.5; /* Amplifies text paragraph breathing separation spaces */\n}</code></pre>
            </div>
            <div class="preview-area" style="color: #64748b; font-size: 0.85rem; font-family: monospace; text-align: center;">
                [Wipes browser defaults & setups clean baseline styles]
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Typography, Colors & Text Glow</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.sans { font-family: sans-serif; } /* Applies clean sleek geometric letters without serifs */\n.serif { font-family: serif; } /* Traditional elegant document type letters containing feet metrics */\n.mono { font-family: monospace; } /* Sets code editor style fixed cell column widths grid letters */\n.bold-italic { font-weight: 700; font-style: italic; } /* Sets full thick styling slant parameters */\n\n.text-primary { color: #38bdf8; } /* Asserts branded crisp sky blue hex identifier color values */\n.text-accent  { color: #eab308; } /* Selects solid gold warning system accent color points */\n\n.text-glow {\n  color: #fff; /* Anchors primary color track values as clean white core base line */\n  text-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8; /* Layered neon text visual shadow drop arrays */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 6px; justify-content: center; align-items: flex-start; text-align: left;">
                <p style="font-family: sans-serif; margin: 0; color: #fff; font-size: 0.9rem;">Sans-serif: Modern & Clean</p>
                <p style="font-family: serif; margin: 0; color: #94a3b8; font-size: 0.9rem;">Serif: Elegant & Traditional</p>
                <p style="font-family: monospace; margin: 0; color: #38bdf8; font-size: 0.85rem;">Monospace: Colored Text Link</p>
                <p style="font-family: sans-serif; font-weight: bold; margin: 2px 0 0 0; color: #ffffff; font-size: 0.95rem; text-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;">✨ Neon Glowing Text</p>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Typography Sizing & Hierarchies (rem)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.hero-content h1 {\n  font-size: 2.5rem; /* Sets scale 2.5 times proportional to base browser font root track size */\n  line-height: 1.2; /* Squishes text height blocks tightly together to avoid tracking gaps */\n  margin-bottom: 0.5rem; /* Pushes downstream items further downwards away safely */\n}\n\n.hero-content h3 {\n  font-size: 1.5rem; /* Intermediate headline title structure setting parameter element */\n  margin-bottom: 1rem; /* Base paragraph layout barrier buffer gap size allocation */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 4px; align-items: flex-start; justify-content: center; text-align: left;">
                <h1 style="font-size: 1.6rem; font-weight: bold; margin: 0; color: #fff; line-height: 1.2;">2.5rem Heading</h1>
                <h3 style="font-size: 1.1rem; font-weight: normal; margin: 0 0 4px 0; color: #eab308;">1.5rem Subtitle</h3>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Heading Left Accent Border Display</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.accent-title {\n  border-left: 4px solid #eab308; /* Draws vertical signature gold pillar divider left side */\n  padding-left: 0.75rem; /* Forces content block to shift away outwards rightwards from accent bar */\n  line-height: 1.1; /* Drops structural column tracking parameters safely */\n}</code></pre>
            </div>
            <div class="preview-area">
                <div style="border-left: 4px solid #eab308; padding-left: 10px; font-family: monospace; font-size: 0.85rem; color: #94a3b8;">
                    Visual Accent Block Layout Tracking
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Glow Effect / Box Shadow</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.glow-box {\n  width: 80px; /* Fixes element container width space metrics limits pixels */\n  height: 80px; /* Asserts absolute vertical block height configuration scale */\n  background-color: #38bdf8; /* Sets high contrast neon blue fill theme context */\n  border-radius: 8px; /* Smooths down perimeter corner sharpness curves */\n  box-shadow: 0 0 20px #38bdf8; /* Generates beautiful outer fuzzy radiance emissions shadow */\n}</code></pre>
            </div>
            <div class="preview-area">
                <div style="width: 80px; height: 80px; background-color: #38bdf8; border-radius: 8px; box-shadow: 0 0 20px #38bdf8;"></div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Image Styling (Circle & Borders)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.styled-img {\n  border: 4px solid #38bdf8; /* Wraps structural graphic frame in heavy solid blue */\n  border-radius: 8px; /* Smooths down harsh edge vertex points gracefully */\n}\n\n.circle-img {\n  width: 100px; /* Forces matching width limits dimension constraints */\n  height: 100px; /* Locks height properties to complete structured perfect square framework */\n  object-fit: cover; /* Keeps graphic asset structural pixel aspects intact without squeezing layouts */\n  border-radius: 50%; /* Trims edges into full mathematically perfect round sphere arcs */\n  border: 3px solid #eab308; /* Accents the circular curve perimeter path with tracking gold layer */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; gap: 15px; justify-content: center; align-items: center;">
                <div style="width: 55px; height: 55px; background: #334155; border: 3px solid #38bdf8; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 1rem;">🖼️</div>
                <div style="width: 55px; height: 55px; background: #334155; border: 3px solid #eab308; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1rem;">👤</div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Ultimate Image Styling Masterclass</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.custom-img {\n  width: 100%; /* Expands out to fill maximum accessible parent block properties workspace dimensions */\n  max-width: 300px; /* Prevents element scaling past high fidelity image source thresholds */\n  height: auto; /* Computes variable height values fluidly on standard scale rules automatically */\n}\n\n.framed-img {\n  border: 4px solid #ffffff; /* Builds crisp high contrast solid profile picture frame */\n  border-radius: 8px; /* Softens block square layout container corner vectors */\n  padding: 5px; /* Inject empty whitespace frame buffer zone separating picture from outline border */\n}\n\n.shadow-img {\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3); /* Multi axis blurred high displacement drop grounding shadows */\n}\n\n.fx-img {\n  filter: grayscale(100%); /* Desaturates embedded asset visual metrics pixels to complete monochrome scale */\n  transition: filter 0.3s; /* Sets clock timer for animating filter transition switches evenly */\n}\n.fx-img:hover {\n  filter: grayscale(0%); /* Snaps complete original color map spectrum elements back on mouse focus triggers */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 10px; align-items: center; justify-content: center; text-align: center;">
                <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 8px; width: 100%;">
                    <div style="display: inline-block; width: 65px; height: 65px; background: linear-gradient(to right, #38bdf8, #34d399); border: 3px solid #fff; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.3);"></div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Styling Link Action Buttons</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.view-btn {\n  display: inline-block; /* Aligns text node element block into structural padding workspace geometry layout */\n  text-decoration: none; /* Strips ugly browser native hyperlinked underline stroke layouts away */\n  background-color: #eab308; /* Injects vibrant gold base block fill values background color selection */\n  color: #0f172a; /* Styles label wording typography dark to maximize access readability specs */\n  padding: 10px 20px; /* Double-axis inner element spatial volume container sizing values padding */\n  border: 2px solid #ffffff; /* Embeds tracking outer border line configuration properties */\n  border-radius: 6px; /* Smoothly rolls off layout sharp square edge corner paths */\n  font-weight: bold; /* Thicken characters font tracking parameters visually */\n  transition: all 0.2s ease; /* Preps transitions for buttery smooth hover animation feedback loops */\n}\n\n.view-btn:hover {\n  background-color: transparent; /* Makes core button background clear on focused user interaction steps */\n  color: #ffffff; /* Shifts inner character text display values to absolute clean white layout fields */\n  border-color: #eab308; /* Swaps the outer edge boundary framing color to original gold element tone */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center;">
                <a href="#" onclick="return false;" style="display: inline-block; text-decoration: none; background-color: #eab308; color: #0f172a; padding: 8px 16px; border: 2px solid #ffffff; border-radius: 6px; font-family: sans-serif; font-weight: bold; font-size: 0.85rem; transition: all 0.2s;" onmouseover="this.style.backgroundColor='transparent'; this.style.color='#ffffff'; this.style.borderColor='#eab308';" onmouseout="this.style.backgroundColor='#eab308'; this.style.color='#0f172a'; this.style.borderColor='#ffffff';">
                    Preview PDF Resume
                </a>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>CSS Nested Selectors (Targeting Tags Inside Classes)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.section-card {\n  background-color: #1e293b; /* Distinct background contrasting main layout canvas layer elements */\n  padding: 2.5rem; /* Distributes generous inner bounding breathing whitespace space layout regions */\n}\n\n.section-card strong {\n  color: #eab308; /* Targets strong formatting tags inside .section-card structures exclusively */\n  font-weight: 600; /* Standardizes text bold line parameters inside nested element selector maps */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; text-align: left; background: rgba(255,255,255,0.01); border-radius: 6px; font-family: sans-serif; font-size: 0.85rem; width: 100%; box-sizing: border-box; gap: 10px;">
                <div style="background: #1e293b; border-radius: 8px; padding: 12px; border: 1px solid rgba(255,255,255,0.05); color: #fff;">
                    <p style="margin: 0;"><strong style="color: #eab308; font-weight: 600;">Academic Honors:</strong> Magna Cum Laude</p>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>navigation bar display</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.navbar {\n  display: flex; /* Activates powerful Flexbox structure layout engine workspace models handles */\n  justify-content: space-between; /* Spreads layout nodes far out leftward and rightward across axis lines */\n  align-items: center; /* Locks inline elements inside alignment row directly dead center vertically */\n  background-color: #1e293b; /* Sets deep dark base container bar display background coloration */\n  padding: 1rem 2rem; /* Applies custom tracking width heights whitespace buffering padding parameters */\n  position: sticky; /* Affixes element box position firmly onto browser screen window view coordinate tracks */\n  top: 0; /* Pins frozen tracking box header directly against absolute upper edge boundary */\n}</code></pre>
            </div>
            <div class="preview-area" style="width: 100%; padding: 0.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; background-color: #1e293b; padding: 0.5rem 1rem; width: 100%; border-radius: 4px; font-size: 0.8rem;">
                    <span style="color: #38bdf8; font-weight: bold;">MySite</span>
                    <div style="display: flex; gap: 10px; color: #94a3b8;"><span>Home</span><span>About</span></div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Clean Navbar Links (No Underlines)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.navbar-links a {\n  color: #94a3b8; /* Pins elegant low-contrast gray tone base color values selector text link */\n  text-decoration: none; /* Absolute critical reset element: Kills unappealing default link underlines */\n  font-size: 1rem; /* Assigns standardized typography layout width height scales */\n  transition: color 0.2s ease; /* Injects time values smoothing out color shifting interactions */\n}\n\n.navbar-links a:hover {\n  color: #ffffff; /* Illuminates hyperlink anchor content labels straight to white color fields */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center;">
                <div style="display: flex; gap: 20px; background: rgba(255,255,255,0.02); padding: 10px 20px; border-radius: 6px;">
                    <a href="#" onclick="return false;" style="color: #94a3b8; text-decoration: none; font-family: sans-serif; font-size: 0.9rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#94a3b8'">About</a>
                    <a href="#" onclick="return false;" style="color: #94a3b8; text-decoration: none; font-family: sans-serif; font-size: 0.9rem; transition: color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='#94a3b8'">Projects</a>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>hero section display</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.hero-section {\n  display: flex; /* Launches layout alignment layout tracking systems module operations */\n  justify-content: center; /* Bunches inner template elements inside the row dead center horizontally */\n  align-items: center; /* Forces content boxes to pull inline centered along vertical lines */\n  text-align: center; /* Shifts internal paragraph multi-line string structures center alignment formats */\n  min-height: 80vh; /* Demands viewport dimension workspace span 80 percent minimal display view */\n  background-color: #0f172a; /* Backs main splash page layout with dark context canvas elements */\n  padding: 2rem; /* Applies standard border safety layout spacer regions cushioning */\n}\n.hero-buttons {\n  display: flex; /* Groups CTA action triggers tightly across uniform tracking systems row nodes */\n  gap: 1rem; /* Locks spatial spacing distance interval between button modules row elements */\n}</code></pre>
            </div>
            <div class="preview-area" style="width: 100%; padding: 0.5rem;">
                <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; background-color: #0b0f19; padding: 1.25rem; width: 100%; border-radius: 4px; border: 1px dashed #334155;">
                    <span style="color: #38bdf8; font-weight: bold; font-size: 1rem;">Centered Hero Frame</span>
                    <div style="display: flex; gap: 8px; margin-top: 5px;">
                        <div style="width: 45px; height: 16px; background: #38bdf8; border-radius: 2px;"></div>
                        <div style="width: 45px; height: 16px; background: #334155; border-radius: 2px;"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Two-Column Split Layout (Flexbox)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.hero-split {\n  display: flex; /* Sets layout baseline mapping coordinates flex track nodes engines */\n  flex-direction: row; /* Places items side-by-side horizontally along tracking standard paths */\n  justify-content: space-between; /* Creates maximum breathing space gap layouts separating sections */\n  align-items: center; /* Stabilizes cross-axis element positioning metrics center lines */\n  flex-wrap: wrap; /* Safety rule: Drops clipping right side components lower down on mobile view maps */\n  gap: 2rem; /* Insults specific structural space dimensions buffers layout block intervals */\n}\n\n.hero-content {\n  flex: 1; /* Injects auto scaling elasticity metrics allowing item component expansion sets */\n  min-width: 300px; /* Locks down barrier values preventing text squeeze deformation profiles */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; width: 100%;">
                <div style="display: flex; gap: 15px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.1); padding: 12px; border-radius: 6px; width: 100%; align-items: center;">
                    <div style="flex: 1; text-align: left;">
                        <div style="width: 70%; height: 8px; background: #fff; border-radius: 4px; margin-bottom: 4px;"></div>
                        <div style="width: 45%; height: 6px; background: rgba(255,255,255,0.4); border-radius: 4px;"></div>
                    </div>
                    <div style="width: 30px; height: 30px; background: #eab308; border-radius: 50%;"></div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Uniform Flexbox Card Grid</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>.grid-container {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap; /* Enables item wrapping down to row line levels automatically */\n  gap: 1.5rem; /* Forms consistent horizontal vertical cell grid gutter spacing values */\n  justify-content: center;\n  align-items: stretch; /* Forces parallel stacked cards to grow matching uniform vertical scale heights */\n  width: 100%;\n}\n\n.grid-container .grid-card {\n  flex: 1 1 calc(20% - 1.5rem); /* Splits parent rows space limits evenly to map out 5 cards columns */\n  min-width: 200px; /* Desktop responsive layout breakpoint compression limits anchor */\n  background-color: #1e293b;\n  padding: 1.5rem;\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; width: 100%;">
                <div style="display: flex; gap: 8px; justify-content: center; width: 100%;">
                    <div style="flex: 1; background: #1e293b; padding: 8px; border-radius: 6px; font-size: 0.7rem; color: #eab308; text-align:center; font-weight: bold;">Box 1</div>
                    <div style="flex: 1; background: #1e293b; padding: 8px; border-radius: 6px; font-size: 0.7rem; color: #eab308; text-align:center; font-weight: bold;">Box 2<br>[Equal Height]</div>
                    <div style="flex: 1; background: #1e293b; padding: 8px; border-radius: 6px; font-size: 0.7rem; color: #eab308; text-align:center; font-weight: bold;">Box 3</div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Content Card Container Layout & Page Spacing</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>section {\n  padding: 4rem 5rem; /* Deploys consistent massive section padding tracks top bottom margins side tracks */\n  max-width: 1200px; /* Restricts line horizontal layouts stretching on mega wide workstation screen sizes */\n  margin: 0 auto; /* Horizontally centers entire page layout sections context blocks dead center */\n}\n\n.info-card {\n  background-color: rgba(255, 255, 255, 0.03); /* Subtle translucent layout sheet background tint */\n  border: 1px solid rgba(255, 255, 255, 0.08); /* Soft low contrast framing container outline layout track */\n  border-radius: 8px; /* Curved container boundary styling elements */\n  padding: 2rem; /* Comfortable internal breathing whitespace room cell blocks */\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); /* Grounding shadow depth layer simulation values shadow */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; width: 100%;">
                <div style="background-color: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 1rem; width: 100%; text-align: left;">
                    <h4 style="color: #ffffff; margin: 0 0 5px 0; font-size: 0.9rem;">Polytechnic University...</h4>
                    <p style="color: #94a3b8; margin: 0; font-size: 0.75rem;">Enclosed block style sample layout tracking.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Dark Mode & Light Mode Toggle</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>:root {\n  --bg-color: #0f172a; /* Globally instantiates active core base background color variables token custom value */\n  --text-color: #ffffff; /* Globally binds base target content font layout shade values variables */\n}\n\nbody.light-theme {\n  --bg-color: #f8fafc; /* Dynamic runtime structural light variable value override parameters token */\n  --text-color: #0f172a; /* Inverts standard layout reading font colors to maximum deep slate */\n}\n\nbody {\n  background-color: var(--bg-color); /* Calls active operational theme colors via design variable engine tracks */\n  color: var(--text-color);\n  transition: background-color 0.3s ease; /* Transitions structural background shifting steps smoothly */\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center;">
                <button onclick="let b=this.parentElement; if(b.style.background==='rgb(248, 250, 252)'){b.style.background='#0f172a'; b.style.color='#fff'; this.textContent='🌙 Dark Mode';}else{b.style.background='#f8fafc'; b.style.color='#0f172a'; this.textContent='☀️ Light Mode';}" style="padding: 6px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); color: inherit; cursor: pointer; font-size: 0.8rem; font-weight: bold;">
                    🌙 Dark Mode
                </button>
            </div>
        </div>
    </div>
`;