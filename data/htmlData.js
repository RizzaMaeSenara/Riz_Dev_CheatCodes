export const htmlData = `
    <div style="background: rgba(56, 189, 248, 0.1); border-left: 4px solid #38bdf8; padding: 1rem; margin-bottom: 2rem; border-radius: 4px; font-size: 0.95rem; line-height: 1.5; color: #cbd5e1;">
        <strong>HTML (HyperText Markup Language):</strong> The structural foundation and semantic skeleton of a webpage. It defines content blocks, embeds media, maps links, and provides accessible layout structures before styles or behavior are injected.
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Standard HTML Boilerplate Structure</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;!DOCTYPE html&gt; &lt;!-- Declares document type as HTML5 --&gt;\n&lt;html lang="en"&gt; &lt;!-- Root wrapper container for the page --&gt;\n&lt;head&gt; &lt;!-- Invisible container for page metadata configuration --&gt;\n  &lt;meta charset="UTF-8"&gt; &lt;!-- Configures universal text character encoding --&gt;\n  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt; &lt;!-- Sets responsive dimensions for mobile --&gt;\n  &lt;title&gt;My Portfolio Dashboard&lt;/title&gt; &lt;!-- Sets visible browser tab text title --&gt;\n  &lt;link rel="stylesheet" href="styles.css"&gt; &lt;!-- Links the stylesheet document --&gt;\n&lt;/head&gt;\n&lt;body&gt; &lt;!-- Visible layout interface container block --&gt;\n\n  &lt;!-- Code goes here --&gt;\n\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>
            </div>
            <div class="preview-area" style="color: #64748b; font-size: 0.85rem; font-family: monospace; text-align: center;">
                [Invisible Document Shell Wrapper Assets Loaded]
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Connecting HTML, CSS, & JS</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;!DOCTYPE html&gt;\n&lt;html lang="en"&gt;\n&lt;head&gt;\n  &lt;!-- 1. Link CSS inside the head --&gt;\n  &lt;link rel="stylesheet" href="styles.css"&gt; &lt;!-- Imports external layouts --&gt;\n&lt;/head&gt;\n&lt;body&gt;\n\n  &lt;h1&gt;Hello World&lt;/h1&gt; &lt;!-- Main page header component content --&gt;\n\n  &lt;!-- 2. Link JS at the very bottom of body --&gt;\n  &lt;script src="app.js"&gt;&lt;/script&gt; &lt;!-- Pulls in interactive engine scripts --&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; justify-content: center; align-items: center; text-align: center;">
                <div style="background: rgba(255,255,255,0.03); border: 1px dashed rgba(255,255,255,0.2); padding: 12px; border-radius: 6px; font-family: monospace; font-size: 0.8rem; width: 100%;">
                    <span style="color: #f06529; font-weight: bold;">index.html</span>
                    <div style="margin: 8px 0; color: #64748b;">⬇️ Pulls styles from / Sends actions to</div>
                    <div style="display: flex; justify-content: space-around; gap: 10px;">
                        <span style="color: #38bdf8; background: rgba(56, 189, 248, 0.1); padding: 2px 6px; border-radius: 4px;">styles.css</span>
                        <span style="color: #f0db4f; background: rgba(240, 219, 79, 0.1); padding: 2px 6px; border-radius: 4px;">app.js</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Text Formatting Elements</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;h1&gt;Main Heading Tier 1&lt;/h1&gt; &lt;!-- Highest value bold page block header title --&gt;\n&lt;p&gt;This is standard body text.&lt;/p&gt; &lt;!-- Main generic typography paragraph wrapper block --&gt;\n&lt;p&gt;Use this for &lt;strong&gt;Bold Emphasis&lt;/strong&gt; values.&lt;/p&gt; &lt;!-- Strong formatting asset --&gt;\n&lt;p&gt;This phrase is &lt;em&gt;italicized text styling&lt;/em&gt;.&lt;/p&gt; &lt;!-- Slanted text emphasis modifier --&gt;\n&lt;p&gt;This demonstrates &lt;u&gt;underlined text tracks&lt;/u&gt;.&lt;/p&gt; &lt;!-- Underline decoration element --&gt;\n&lt;p&gt;First line break row segment.&lt;br&gt;Second row line.&lt;/p&gt; &lt;!-- Immediate newline breaking line feed --&gt;\n&lt;hr&gt; &lt;!-- Visual separate break block row horizontal dividing rule line --&gt;\n&lt;p&gt;&lt;small&gt;Fine print disclaimer notices text.&lt;/small&gt;&lt;/p&gt; &lt;!-- Downscaled small font element --&gt;\n&lt;p&gt;This text contains &lt;mark&gt;highlighted content text links&lt;/mark&gt;.&lt;/p&gt; &lt;!-- Colored background span indicator --&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; text-align: left; font-family: sans-serif; font-size: 0.85rem; color: #cbd5e1; display: flex; flex-direction: column; gap: 6px; width:100%;">
                <h1 style="font-size: 1.3rem; color: #fff; margin:0;">Main Heading Tier 1</h1>
                <p style="margin:0;">This is standard body text.</p>
                <p style="margin:0;">Use this for <strong>Bold Emphasis</strong> values.</p>
                <p style="margin:0;">This phrase is <em>italicized text styling</em>.</p>
                <p style="margin:0;">This demonstrates <u>underlined text tracks</u>.</p>
                <p style="margin:0;">First line break row segment.<br>Second row line.</p>
                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.1); margin: 4px 0;">
                <p style="margin:0;"><small style="color: #94a3b8;">Fine print disclaimer notices text.</small></p>
                <p style="margin:0;">This text contains <mark style="background: #eab308; color: #0f172a; padding: 0 4px; border-radius: 2px;">highlighted content text links</mark>.</p>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Heading with Left Border Accent</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;h2 class="accent-title"&gt;About Me&lt;/h2&gt; &lt;!-- Section block header connected to your signature border layout --&gt;</code></pre>
            </div>
            <div class="preview-area">
                <h2 style="font-family: sans-serif; font-size: 1.5rem; color: #fff; border-left: 4px solid #eab308; padding-left: 10px; line-height: 1.1; margin: 0;">About Me</h2>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Inline Text Highlighting (Span Tag)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;h1&gt;Hi, I'm &lt;span class="text-highlight"&gt;Rizza Mae&lt;/span&gt;&lt;/h1&gt; &lt;!-- Isolated targeted typography span component --&gt;\n&lt;h3&gt;&lt;span class="text-highlight"&gt;Computer Engineer&lt;/span&gt; & Frontend Developer&lt;/h3&gt; &lt;!-- Subheading text highlighting block --&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center; text-align: center;">
                <div style="font-family: sans-serif; font-size: 1.1rem; font-weight: bold; color: #ffffff;">
                    Hi, I'm <span style="color: #eab308;">Rizza Mae</span>
                </div>
                <span style="font-size: 0.75rem; opacity: 0.5;">[Targeted styling without breaking the line block]</span>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Adding Images</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;img src="image.jpg" alt="Description of the image"&gt; &lt;!-- Standard raw image asset file element path track link --&gt;\n\n&lt;img src="profile.jpg" alt="Profile Picture" class="portrait-style"&gt; &lt;!-- Styled image framework node element instance --&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center;">
                <div style="border: 2px dashed rgba(255, 255, 255, 0.2); padding: 15px; border-radius: 8px; text-align: center; width: 100%; background: rgba(255,255,255,0.02);">
                    <div style="font-size: 1.5rem; margin-bottom: 4px;">🖼️</div>
                    <span style="font-size: 0.8rem; font-family: monospace; color: #a7f3d0;">[Image with .portrait-style]</span>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Open File/Resume in New Tab</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;a href="assets/resume.pdf" target="_blank" class="view-btn"&gt; &lt;!-- Anchor link target blank forces external tab load process --&gt;\n  View Resume\n&lt;/a&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem;">
                <a href="#" onclick="return false;" style="padding: 8px 16px; background: #eab308; color: #0f172a; border-radius: 4px; font-size: 0.85rem; font-weight: bold; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;">
                    📄 View Resume
                </a>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Social Links & Auto-Email Triggers</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;a href="https://github.com/yourusername" target="_blank"&gt;GitHub&lt;/a&gt; &lt;!-- Standard link out to external network platforms --&gt;\n\n&lt;a href="mailto:your.email@example.com?subject=Portfolio%20Inquiry"&gt;Email Me&lt;/a&gt; &lt;!-- Direct automated default mail protocol launch path --&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 10px; align-items: center;">
                <a href="#" onclick="return false;" style="color: #38bdf8; text-decoration: none; font-size: 0.9rem; font-weight: bold;">🔗 GitHub Profile ↗</a>
                <a href="#" onclick="return false;" style="color: #34d399; text-decoration: none; font-size: 0.9rem; font-weight: bold;">✉️ Email Me (mailto)</a>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Media Integration (Video, Audio & Frames)</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;video src="movie.mp4" controls width="250"&gt;&lt;/video&gt; &lt;!-- Embedded movie player tool platform interface containing tracking user controls --&gt;\n&lt;audio src="sound.mp3" controls&gt;&lt;/audio&gt; &lt;!-- Direct interface console item module loop music track play asset --&gt;\n&lt;iframe src="https://example.com" width="100%" height="150"&gt;&lt;/iframe&gt; &lt;!-- Embedded inline frame sandbox layout for displaying separate target sites --&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 0.5rem; width:100%; font-family: monospace; font-size:0.75rem; color:#94a3b8; text-align:center; display:flex; flex-direction:column; gap:4px;">
                <div style="background:rgba(255,255,255,0.05); padding:6px; border-radius:4px;">▶️ Video Player Block UI Simulator Component [controls]</div>
                <div style="background:rgba(255,255,255,0.05); padding:6px; border-radius:4px;">🎵 Audio Stream Panel UI Engine Simulator</div>
                <div style="background:rgba(255,255,255,0.05); padding:10px; border: 1px solid rgba(255,255,255,0.1); border-radius:4px;">🌐 [iFrame Sandbox Window Site Container View Frame]</div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>HTML Lists & Typography Tags</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;p&gt;\n  Bachelor of Science in Computer Engineering\n  &lt;br&gt; &lt;!-- Newline separator break block --&gt;\n  &lt;em&gt;Graduated: November 5, 2025&lt;/em&gt; &lt;!-- Italic typography accent setting --&gt;\n&lt;/p&gt;\n\n&lt;ul&gt; &lt;!-- Unordered List: Bullet point wrapping context tree --&gt;\n  &lt;li&gt;&lt;strong&gt;Academic Honors:&lt;/strong&gt; Magna Cum Laude&lt;/li&gt; &lt;!-- Inner listed item node --&gt;\n  &lt;li&gt;&lt;strong&gt;Academic Distinction:&lt;/strong&gt; President's List (2021 – Graduation)&lt;/li&gt; &lt;!-- Inner item layout --&gt;\n  &lt;li&gt;&lt;strong&gt;Scholarship:&lt;/strong&gt; Recipient of the Iskolar ng Biñan Scholarship&lt;/li&gt; &lt;!-- Row block list bullet node --&gt;\n&lt;/ul&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; text-align: left; font-family: sans-serif; font-size: 0.85rem; width: 100%; box-sizing: border-box;">
                <p style="margin: 0; color: #fff;">Bachelor of Science in Computer Engineering<br><em style="color: #94a3b8; font-size: 0.8rem;">Graduated: November 5, 2025</em></p>
                <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #fff; list-style-type: disc;">
                    <li style="margin-bottom: 4px;"><strong style="color: #eab308;">Academic Honors:</strong> Magna Cum Laude</li>
                    <li style="margin-bottom: 4px;"><strong style="color: #eab308;">Academic Distinction:</strong> President's List</li>
                </ul>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Ordered & Definition Lists</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;ol&gt; &lt;!-- Ordered List: Generates sequential numbered item blocks automatically --&gt;\n  &lt;li&gt;Java Development&lt;/li&gt; &lt;!-- Step item index block 1 --&gt;\n  &lt;li&gt;Python Backend Applications&lt;/li&gt; &lt;!-- Step item index block 2 --&gt;\n&lt;/ol&gt;\n\n&lt;dl&gt; &lt;!-- Definition List: Context dictionary container tree wrapper layout --&gt;\n  &lt;dt&gt;Mendix&lt;/dt> &lt;!-- Definition Term: The label concept component dictionary text link key --&gt;\n  &lt;dd&gt;A low-code rapid enterprise application engineering deployment framework.&lt;/dd&gt; &lt;!-- Definition Detail: Description narrative block --&gt;\n&lt;/dl&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; text-align: left; font-family: sans-serif; font-size: 0.85rem; color: #fff; width:100%;">
                <ol style="margin: 0 0 10px 20px; padding: 0;">
                    <li>Java Development</li>
                    <li>Python Backend Applications</li>
                </ol>
                <dl style="margin: 0;">
                    <dt style="font-weight: bold; color: #eab308;">Mendix</dt>
                    <dd style="margin-left: 10px; color: #94a3b8; font-size: 0.8rem;">A low-code rapid enterprise application engineering deployment framework.</dd>
                </dl>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Structured Information Tables</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;table style="width:100%; border-collapse: collapse;"&gt; &lt;!-- Main tabular layout data mapping frame structural setup --&gt;\n  &lt;tr&gt; &lt;!-- Table Row: Root horizontal column wrapper structure grid node --&gt;\n    &lt;th style="border: 1px solid #334155; padding: 8px;"&gt;Framework Tools&lt;/th&gt; &lt;!-- Table Header: Bold text cell asset columns --&gt;\n    &lt;th style="border: 1px solid #334155; padding: 8px;"&gt;Expertise Rank&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td style="border: 1px solid #334155; padding: 8px;"&gt;React Native App Engine&lt;/td&gt; &lt;!-- Table Data Cell: Standard row info column entry --&gt;\n    &lt;td style="border: 1px solid #334155; padding: 8px;"&gt;Intermediate Core&lt;/td= &lt;!-- Table Data Cell info text block entry --&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 0.5rem; width:100%;">
                <table style="width:100%; border-collapse: collapse; font-family: sans-serif; font-size: 0.8rem; color: #fff; text-align: left;">
                    <tr style="background: #1e293b;">
                        <th style="border: 1px solid #334155; padding: 6px;">Framework Tools</th>
                        <th style="border: 1px solid #334155; padding: 6px;">Expertise Rank</th>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #334155; padding: 6px; color:#94a3b8;">React Native App Engine</td>
                        <td style="border: 1px solid #334155; padding: 6px; color:#94a3b8;">Intermediate Core</td>
                    </tr>
                </table>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Standard Button</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;button style="padding: 10px 20px; background: #38bdf8; border: none; border-radius: 4px; color: white; cursor: pointer;"&gt;\n Click Me\n&lt;/button&gt; &lt;!-- Default functional form trigger click execution button object UI --&gt;</code></pre>
            </div>
            <div class="preview-area">
                <button style="padding: 10px 20px; background: #38bdf8; border: none; border-radius: 4px; color: white; cursor: pointer;">Click Me</button>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Icon & Emoji Action Buttons</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;!-- 1. Clean HTML Button Wrapper with an Emoji --&gt;\n&lt;button class="icon-btn" onclick="toggleTheme()"&gt;🌙&lt;/button&gt; &lt;!-- Borderless visual canvas action node trigger --&gt;\n\n&lt;!-- 2. CSS to strip default button styling and add a hover scale effect --&gt;\n.icon-btn {\n  background: none;      &lt;!-- Removes default grey block padding fill background colors --&gt;\n  border: none;          &lt;!-- Removes default browser bevel boundary edge outline parameters --&gt;\n  font-size: 1.5rem;     &lt;!-- Expands character sizing scales crisply --&gt;\n  cursor: pointer;       &lt;!-- Swaps active pointer to clickable hand asset shapes --&gt;\n  padding: 8px;\n  transition: transform 0.2s ease; &lt;!-- Fluid animation time tracker constants --&gt;\n}\n\n.icon-btn:hover {\n  transform: scale(1.15); &lt;!-- Scales spatial sizes larger on focus actions --&gt;\n}</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center;">
                <button class="preview-icon-btn-test" style="background: none; border: none; font-size: 1.8rem; cursor: pointer; padding: 8px; transition: transform 0.2s ease;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
                    🌙
                </button>
                <span style="font-size: 0.75rem; opacity: 0.6;">(Hover to test scale action)</span>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Interactive User Forms</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;form action="/submit-data" method="POST"&gt; &lt;!-- Form Wrapper: Packages tracking user inputs to server targets --&gt;\n  &lt;input type="text" placeholder="Enter Full Name..." class="form-input"&gt; &lt;!-- Input Field: Single-line alphanumeric text stream --&gt;\n  &lt;textarea placeholder="Write cover letter details here..."&gt;&lt;/textarea&gt; &lt;!-- Multi-line Text Block Area element tracking node --&gt;\n  &lt;select name="role-select"&gt; &lt;!-- Dropdown Selection Layout: Holds toggle menu selector row components --&gt;\n    &lt;option value="swe"&gt;Software Engineer (Doer Mentality)&lt;/option= &lt;!-- Selectable context menu option variant link --&gt;\n    &lt;option value="qa"&gt;Quality Assurance Technical Engineer&lt;/option&gt;\n  &lt;/select&gt;\n  &lt;button type="submit"&gt;Send Application Package&lt;/button= &lt;!-- Form Action Trigger: Sends wrapped dataset to server endpoint --&gt;\n&lt;/form&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 0.75rem; width:100%;">
                <div style="display: flex; flex-direction: column; gap: 6px; width: 100%; font-family: sans-serif;">
                    <input type="text" placeholder="Enter Full Name..." style="background: #0f172a; border: 1px solid #334155; padding: 4px 8px; border-radius: 4px; color: #fff; font-size: 0.75rem;">
                    <textarea placeholder="Write cover letter details here..." style="background: #0f172a; border: 1px solid #334155; padding: 4px 8px; border-radius: 4px; color: #fff; font-size: 0.75rem; height: 35px; resize: none;"></textarea>
                    <select style="background: #0f172a; border: 1px solid #334155; padding: 4px; border-radius: 4px; color: #fff; font-size: 0.75rem;">
                        <option>Software Engineer (Doer Mentality)</option>
                        <option>Quality Assurance Technical Engineer</option>
                    </select>
                    <button type="button" style="background: #34d399; border:none; padding: 6px; border-radius:4px; color:#0f172a; font-weight:bold; font-size:0.75rem; cursor:pointer;">Send Application Package</button>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Navigation bar structure</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;nav class="navbar"&gt; &lt;!-- Navigation: Structural semantic menu header navigation wrapper link context --&gt;\n  &lt;div class="logo"&gt;MySite&lt;/div= &lt;!-- Structural tracking brand indicator box container element --&gt;\n  &lt;div class="nav-links"&gt; &lt;!-- Container grouping row elements together --&gt;\n    &lt;a href="#"&gt;Home&lt;/a&gt; &lt;!-- Context section jumper link asset node component row --&gt;\n    &lt;a href="#"&gt;About&lt;/a&gt;\n    &lt;a href="#"&gt;Contact&lt;/a&gt;\n  &lt;/div&gt;\n&lt;/nav&gt;</code></pre>
            </div>
            <div class="preview-area">
                <div style="font-size: 0.9rem; text-align: center; color: #94a3b8;">
                    MySite &nbsp; [Home] &nbsp; [About] &nbsp; [Contact]
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Hero section structure</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;header class="hero-section"&gt; &lt;!-- Page Header: High priority splash introduction container block structure --&gt;\n  &lt;div class="hero-content"&gt; &lt;!-- Central layout alignment wrapper segment box node module --&gt;\n    &lt;h1&gt;Build Faster with Pure Code&lt;/h1&gt;\n    &lt;p&gt;Skip the documentation grind. Access your custom dev shortcuts instantly.&lt;/p&gt;\n    &lt;div class="hero-buttons"&gt; &lt;!-- Operational cluster container block button alignment wrapper --&gt;\n      &lt;button class="cta-btn primary"&gt;Get Started&lt;/button&gt;\n      &lt;button class="cta-btn secondary"&gt;Learn More&lt;/button&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/header&gt;</code></pre>
            </div>
            <div class="preview-area">
                <div style="font-size: 0.85rem; text-align: center; color: #94a3b8; max-width: 260px;">
                    <h3 style="color: #fff; margin-bottom: 4px; font-size: 1rem;">Build Faster...</h3>
                    <p style="margin-bottom: 10px; font-size: 0.75rem; line-height: 1.2;">Skip the documentation grind...</p>
                    <div style="display: flex; gap: 6px; justify-content: center;">
                        <span style="border: 1px solid #38bdf8; background: #38bdf8; color: #0f172a; padding: 2px 6px; font-size: 0.65rem; font-weight: bold; border-radius: 2px;">[Get Started]</span>
                        <span style="border: 1px solid #94a3b8; color: #94a3b8; padding: 2px 6px; font-size: 0.65rem; border-radius: 2px;">[Learn More]</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Smooth Scroll Section Anchors</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;nav class="navbar"&gt;\n  &lt;a href="#about-section"&gt;About&lt;/a&gt; &lt;!-- Target anchor link pairing target container tag signature index matching --&gt;\n  &lt;a href="#projects-section"&gt;Projects&lt;/a&gt;\n&lt;/nav&gt;\n\n&lt;section id="about-section"&gt; &lt;!-- Section block: Structural area layout wrapper tagged with absolute ID token --&gt;\n  &lt;h2&gt;About Me&lt;/h2&gt;\n&lt;/section&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 1rem; display: flex; flex-direction: column; gap: 10px; justify-content: center; align-items: center; text-align: center;">
                <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 10px; border-radius: 6px; width: 100%; font-size: 0.8rem;">
                    <div style="display: flex; gap: 15px; justify-content: center; margin-bottom: 5px;">
                        <a href="#" onclick="return false;" style="color: #38bdf8; text-decoration: none; font-weight: bold;">⚓ Go to About</a>
                        <a href="#" onclick="return false;" style="color: #34d399; text-decoration: none; font-weight: bold;">⚓ Go to Projects</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="cheat-card">
        <div class="cheat-header"><span>Full Semantic Page Blueprint Skeleton</span><button class="copy-btn" onclick="copyCode(this)">Copy</button></div>
        <div class="cheat-body">
            <div class="code-area">
                <pre><code>&lt;main id="main-content"&gt; &lt;!-- Main Content: Enclosing framework container housing unique body data layout sets --&gt;\n  &lt;section&gt; &lt;!-- Section: Generic segment context tree containing independent theme topics --&gt;\n    &lt;article&gt; &lt;!-- Article: Independent self-contained news or blog textual copy item modules --&gt;\n      &lt;p&gt;Standalone independent document statement details row copy text.&lt;/p&gt;\n    &lt;/article&gt;\n  &lt;/section&gt;\n  &lt;aside&gt; &lt;!-- Sidebar: Tangential callout blocks or separate secondary text data listings links --&gt;\n    &lt;h4&gt;Quick Links Panel&lt;/h4&gt;\n  &lt;/aside&gt;\n&lt;/main&gt;\n&lt;footer&gt; &lt;!-- Footer: Ground base closure block mapping copyrights, legal policy terms, or contact handles --&gt;\n  &lt;p&gt;&copy; 2026 Core Engineering Systems&lt;/p&gt;\n&lt;/footer&gt;</code></pre>
            </div>
            <div class="preview-area" style="padding: 0.5rem; width:100%; font-family: monospace; font-size:0.75rem; text-align:center; color:#94a3b8; display:flex; flex-direction:column; gap:4px;">
                <div style="background:rgba(255,255,255,0.02); padding:4px; border:1px solid rgba(255,255,255,0.05);">📂 [main] Core Frame Workspace Engine Container</div>
                <div style="display:flex; gap:4px; width:100%;">
                    <div style="flex:2; background:rgba(56,189,248,0.05); padding:6px;">📄 [article] Main Story</div>
                    <div style="flex:1; background:rgba(234,179,8,0.05); padding:6px;">🎛️ [aside] Sidebar</div>
                </div>
                <div style="background:rgba(255,255,255,0.04); padding:4px;">🏁 [footer] End of Interface Core Page Row Mapping</div>
            </div>
        </div>
    </div>
`;